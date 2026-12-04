import {SAMPLE_RATE} from './fbank';
import {type Decision, unitMean, type Voiceprints} from './voiceprints';

export interface ListenOptions {
    listenSeconds: number; // how long one listen lasts
    chunkSeconds: number;  // audio per embedding
    hopSeconds: number;    // distance between chunk starts
    quietRms: number;      // under this level a "no match" is reported as "too quiet"
}

export const DEFAULT_LISTEN: ListenOptions = {listenSeconds: 10, chunkSeconds: 4, hopSeconds: 2, quietRms: 0.0004};

export type ListenResult = Decision & { tooQuiet: boolean; rms: number };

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
                this.onProvisional?.(this.voiceprints.decide(unitMean(this.done)));
            }).catch(() => undefined);
        }
        return this.isFull;
    }

    async finish(): Promise<ListenResult> {
        const embeddings = await Promise.all(this.pending);
        let sum = 0;
        for (let i = 0; i < this.filled; i++) sum += this.buf[i] * this.buf[i];
        const rms = Math.sqrt(sum / Math.max(1, this.filled));
        if (!embeddings.length) return {match: null, ranked: [], tooQuiet: true, rms};
        const d = this.voiceprints.decide(unitMean(embeddings));
        return {...d, tooQuiet: !d.match && rms < this.opts.quietRms, rms};
    }
}
