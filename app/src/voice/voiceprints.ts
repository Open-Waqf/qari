/** The list of reciters the app knows, with their voiceprints, and the rule that names one or says "not in my list". */
export interface Reciter {
    id: string;
    en: string;
    ar: string;
    /** The reciter's page on mp3quran.net (www.mp3quran.net/eng/<page>), when there is one. */
    page?: string;
    /**
     * The score this reciter needs to be named, when it is higher than the list's threshold. A longer list gives
     * a stranger a name more often: measured 2026-12-19 going from 56 to 150 reciters, 3.6% to 6.7% of listens with
     * one limit for all, 3.1% with 0.66 for the 94 added ones (named right 95.4% of the time instead of 97.7%).
     */
    limit?: number;
}

export interface VoiceprintFile {
    version: number;
    model: string;
    dim: number;
    threshold: number;
    /** Optional: how far the best reciter must be ahead of the second (default DEFAULT_LEAD). */
    lead?: number;
    reciters: Reciter[];
    /** `limit`: the score this voiceprint needs to name its reciter, in place of the reciter's own limit. */
    prints: { r: number; src: string; phone: boolean; limit?: number }[];
    data: string; // base64 of float32 little-endian [prints x dim], each row unit length
}

export interface Candidate {
    reciter: Reciter;
    score: number;
    /** The score needed to be named: the limit of his closest voiceprint, or his own, or the list's threshold. */
    limit: number;
}

/**
 * The best reciter must also be this far ahead of the second one. Measured on 2026-12-04: at normal pace it
 * took wrong names from 0.8% to 0% and "removed reciter still named" from 3.8% to 2.0%, for 0.4% fewer
 * right names (simulated phone test, 710 listens); 62 real phone recordings: right 50 -> 50, removed-named 2 -> 1.
 */
export const DEFAULT_LEAD = 0.05;
/** Under the threshold but at least this: a near miss, answered "not sure" instead of "not in my list". */
export const UNSURE_FLOOR = 0.5;
/**
 * A near miss whose best reciter is this far ahead of the second gets a "maybe" name, shown as a guess.
 * Twice the lead a full name needs. Measured on 186 real recordings (2026-12-06): 10 more right names, 0 wrong,
 * and a reciter who is not in the list got a "maybe" name 4 times (2%). With no lead rule it was 9 wrong and 40%.
 */
export const MAYBE_LEAD = 0.1;

export interface Decision {
    /** The named reciter, or null when the best score is under his limit or not far enough ahead of the second. */
    match: Reciter | null;
    /** No name, but close: the best score is at least UNSURE_FLOOR. Never comes with a `match`. */
    unsure: boolean;
    /** A guess to show as "maybe", never as found: unsure, and the best reciter is MAYBE_LEAD ahead of the second. */
    maybe: Reciter | null;
    /** Best candidates, best first, whatever the threshold says. */
    ranked: Candidate[];
}

export class Voiceprints {
    readonly reciters: Reciter[];
    readonly threshold: number;
    readonly lead: number;
    readonly dim: number;
    private readonly owner: Int32Array;
    private readonly limits: number[];
    private readonly data: Float32Array;

    constructor(file: VoiceprintFile) {
        if (file.version !== 1) throw new Error(`Unsupported voiceprints version ${file.version}`);
        const bin = atob(file.data);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        this.data = new Float32Array(bytes.buffer);
        if (this.data.length !== file.prints.length * file.dim) throw new Error('Voiceprints file is damaged');
        this.reciters = file.reciters;
        this.threshold = file.threshold;
        this.lead = file.lead ?? DEFAULT_LEAD;
        this.dim = file.dim;
        this.owner = Int32Array.from(file.prints, p => p.r);
        this.limits = file.prints.map(p => Math.max(this.threshold, p.limit ?? this.reciters[p.r].limit ?? 0));
    }

    /** @param embedding unit-length voice embedding of what was heard */
    decide(embedding: Float32Array, exclude?: string): Decision {
        const best = new Float32Array(this.reciters.length).fill(-2);
        const limit = new Array<number>(this.reciters.length).fill(this.threshold);
        for (let p = 0; p < this.owner.length; p++) {
            let s = 0;
            const off = p * this.dim;
            for (let i = 0; i < this.dim; i++) s += this.data[off + i] * embedding[i];
            if (s > best[this.owner[p]]) {
                best[this.owner[p]] = s;
                limit[this.owner[p]] = this.limits[p];
            }
        }
        const ranked = this.reciters
            .map((reciter, i) => ({reciter, score: best[i], limit: limit[i]}))
            .filter(c => c.reciter.id !== exclude)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
        const top = ranked[0]?.score ?? -2;
        const ahead = ranked.length < 2 || top - ranked[1].score >= this.lead;
        const match = ranked.length && top >= ranked[0].limit && ahead ? ranked[0].reciter : null;
        const unsure = !match && top >= UNSURE_FLOOR;
        const farAhead = ranked.length < 2 || top - ranked[1].score >= MAYBE_LEAD;
        return {match, unsure, maybe: unsure && farAhead ? ranked[0].reciter : null, ranked};
    }
}

/** Mean of unit vectors, made unit length again. */
export function unitMean(vectors: Float32Array[]): Float32Array {
    const out = new Float32Array(vectors[0].length);
    for (const v of vectors) for (let i = 0; i < out.length; i++) out[i] += v[i];
    let n = 0;
    for (let i = 0; i < out.length; i++) n += out[i] * out[i];
    n = Math.sqrt(n) || 1;
    for (let i = 0; i < out.length; i++) out[i] /= n;
    return out;
}
