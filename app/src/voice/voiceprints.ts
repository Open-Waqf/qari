/** The list of reciters the app knows, with their voiceprints, and the rule that names one or says "not in my list". */
export interface Reciter {
    id: string;
    en: string;
    ar: string;
}

export interface VoiceprintFile {
    version: number;
    model: string;
    dim: number;
    threshold: number;
    reciters: Reciter[];
    prints: { r: number; src: string; phone: boolean }[];
    data: string; // base64 of float32 little-endian [prints x dim], each row unit length
}

export interface Candidate {
    reciter: Reciter;
    score: number;
}

export interface Decision {
    /** The named reciter, or null when the best score is under the threshold ("not in my list"). */
    match: Reciter | null;
    /** Best candidates, best first, whatever the threshold says. */
    ranked: Candidate[];
}

export class Voiceprints {
    readonly reciters: Reciter[];
    readonly threshold: number;
    readonly dim: number;
    private readonly owner: Int32Array;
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
        this.dim = file.dim;
        this.owner = Int32Array.from(file.prints, p => p.r);
    }

    /** @param embedding unit-length voice embedding of what was heard */
    decide(embedding: Float32Array, exclude?: string): Decision {
        const best = new Float32Array(this.reciters.length).fill(-2);
        for (let p = 0; p < this.owner.length; p++) {
            let s = 0;
            const off = p * this.dim;
            for (let i = 0; i < this.dim; i++) s += this.data[off + i] * embedding[i];
            if (s > best[this.owner[p]]) best[this.owner[p]] = s;
        }
        const ranked = this.reciters
            .map((reciter, i) => ({reciter, score: best[i]}))
            .filter(c => c.reciter.id !== exclude)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
        return {match: ranked.length && ranked[0].score >= this.threshold ? ranked[0].reciter : null, ranked};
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
