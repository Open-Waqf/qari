import {SAMPLE_RATE} from './fbank';
import {type Decision, unitMean, type Voiceprints} from './voiceprints';

export interface ListenOptions {
    listenSeconds: number; // how long one listen lasts
    chunkSeconds: number;  // audio per embedding
    hopSeconds: number;    // distance between chunk starts
    quietRms: number;      // under this level there is nothing to hear
    steadyRatio: number;   // loud/soft ratio under which the sound is a steady noise, not a voice
    earlyScore: number;    // a name before the listen is full needs at least this score...
    earlyLead: number;     // ...and at least this lead over the second reciter
}

/**
 * Early answers (0.70 and 0.15, much stricter than the final 0.60 and 0.05), measured 2026-12-19: 0 wrong early
 * names in 62 real phone recordings, 1,260 simulated phone listens and 720 listens of 30 reciters who are not in
 * the list; 1 wrong in 887 listens with noise, echo or low quality (another reciter playing behind the voice).
 * Same right names in total, mean wait about 7 to 8 s instead of 10.
 */
export const DEFAULT_LISTEN: ListenOptions = {
    listenSeconds: 10, chunkSeconds: 4, hopSeconds: 2, quietRms: 0.0005, steadyRatio: 2.5, earlyScore: 0.7, earlyLead: 0.15,
};

/** noVoice: what was heard is too quiet or too steady to be a recitation. Then no reciter is named, whatever the score. */
export type ListenResult = Decision & {
    noVoice: boolean;
    rms: number;
    /** Loud moments over soft ones (see loudSoftRatio); under `steadyRatio` the sound counts as a steady noise. */
    steadiness: number;
};

/**
 * One listen: takes 16 kHz audio as it arrives, embeds overlapping chunks while listening
 * (so the answer is ready when listening ends) and decides on the mean of the chunk embeddings.
 */
export class ListenSession {
    private readonly buf: Float32Array;
    private filled = 0;
    private nextChunk = 0;
    private readonly pending: Promise<Float32Array>[] = [];
    private readonly done: Float32Array[] = [];
    private answerEarly!: (r: ListenResult) => void;
    /**
     * Resolves when the voice is clearly recognised before the listen is full: the listen can stop there.
     * Never resolves otherwise; then finish() gives the answer after the full listen.
     */
    readonly early = new Promise<ListenResult>(resolve => this.answerEarly = resolve);

    constructor(
        private readonly embed: (chunk: Float32Array) => Promise<Float32Array>,
        private readonly voiceprints: Voiceprints,
        private readonly opts: ListenOptions = DEFAULT_LISTEN,
        private readonly onProvisional?: (d: Decision) => void,
    ) {
        this.buf = new Float32Array(Math.round(opts.listenSeconds * SAMPLE_RATE));
    }

    /** 0..1 */
    get progress(): number {
        return this.filled / this.buf.length;
    }

    get isFull(): boolean {
        return this.filled >= this.buf.length;
    }

    /** A copy of the 16 kHz sound heard so far (for the debug mode: it is what the voice model was given). */
    get audio(): Float32Array {
        return this.buf.slice(0, this.filled);
    }

    /** Add audio. Returns true once enough has been heard; then call finish(). */
    push(samples: Float32Array): boolean {
        const n = Math.min(samples.length, this.buf.length - this.filled);
        this.buf.set(n === samples.length ? samples : samples.subarray(0, n), this.filled);
        this.filled += n;
        const chunk = Math.round(this.opts.chunkSeconds * SAMPLE_RATE), hop = Math.round(this.opts.hopSeconds * SAMPLE_RATE);
        while (this.nextChunk * hop + chunk <= this.filled) {
            const start = this.nextChunk++ * hop;
            const p = this.embed(this.buf.slice(start, start + chunk));
            this.pending.push(p);
            p.then(e => {
                this.done.push(e);
                const d = this.voiceprints.decide(unitMean(this.done));
                this.onProvisional?.(d);
                this.checkEarly(d);
            }).catch(() => undefined);
        }
        return this.isFull;
    }

    async finish(): Promise<ListenResult> {
        const embeddings = await Promise.all(this.pending);
        const rms = this.rms();
        if (!embeddings.length) return {match: null, unsure: false, maybe: null, ranked: [], noVoice: true, rms, steadiness: 0};
        const d = this.voiceprints.decide(unitMean(embeddings));
        // Checked before any name is given: on a real phone, plain room noise once scored 0.605 for a reciter.
        const steadiness = this.loudSoftRatio();
        const noVoice = rms < this.opts.quietRms || steadiness < this.opts.steadyRatio;
        return noVoice ? {match: null, unsure: false, maybe: null, ranked: d.ranked, noVoice, rms, steadiness} : {...d, noVoice, rms, steadiness};
    }

    /** A name before the listen is full: only for a clear match, and only if what was heard so far sounds like a voice. */
    private checkEarly(d: Decision) {
        if (this.isFull || !d.match) return; // once full, finish() answers with every chunk
        const [first, second] = d.ranked;
        if (first.score < this.opts.earlyScore || (second && first.score - second.score < this.opts.earlyLead)) return;
        const rms = this.rms(), steadiness = this.loudSoftRatio();
        if (rms < this.opts.quietRms || steadiness < this.opts.steadyRatio) return;
        this.answerEarly({...d, noVoice: false, rms, steadiness});
    }

    private rms(): number {
        let sum = 0;
        for (let i = 0; i < this.filled; i++) sum += this.buf[i] * this.buf[i];
        return Math.sqrt(sum / Math.max(1, this.filled));
    }

    /**
     * A voice goes up and down many times a second; room noise, a fan or a hum does not.
     * Level of the loud moments (95th percentile of 25 ms frames) over the soft ones (10th).
     * Measured on the phone recordings: recitation 3.4 or more, room noise about 2.
     */
    private loudSoftRatio(): number {
        const frame = Math.round(0.025 * SAMPLE_RATE);
        const levels: number[] = [];
        for (let start = 0; start + frame <= this.filled; start += frame) {
            let sum = 0;
            for (let i = start; i < start + frame; i++) sum += this.buf[i] * this.buf[i];
            levels.push(Math.sqrt(sum / frame));
        }
        if (levels.length < 20) return Infinity;
        levels.sort((a, b) => a - b);
        return levels[Math.floor(levels.length * 0.95)] / Math.max(levels[Math.floor(levels.length * 0.1)], 1e-9);
    }
}
