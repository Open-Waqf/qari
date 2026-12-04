import {fbank, NUM_BINS} from './fbank';

/** The part of onnxruntime-web we use; lets tests and the worker pass their own instance. */
export interface OrtLike {
    InferenceSession: { create(model: ArrayBuffer | Uint8Array | string, opts?: unknown): Promise<any> };
    Tensor: new (type: 'float32', data: Float32Array, dims: number[]) => any;
}

/** Turns audio into a unit-length voice embedding with the bundled speaker model. */
export class Embedder {
    private constructor(private readonly ort: OrtLike, private readonly session: any) {
    }

    static async create(ort: OrtLike, model: ArrayBuffer | Uint8Array | string): Promise<Embedder> {
        return new Embedder(ort, await ort.InferenceSession.create(model, {executionProviders: ['wasm']}));
    }

    /** @param signal mono 16 kHz audio, at least about one second */
    async embed(signal: Float32Array): Promise<Float32Array> {
        const {data, frames} = fbank(signal);
        if (frames < 20) throw new Error('Audio too short to embed');
        const out = await this.session.run({[this.session.inputNames[0]]: new this.ort.Tensor('float32', data, [1, frames, NUM_BINS])});
        const e = Float32Array.from(out[this.session.outputNames[0]].data as Float32Array);
        let n = 0;
        for (let i = 0; i < e.length; i++) n += e[i] * e[i];
        n = Math.sqrt(n) || 1;
        for (let i = 0; i < e.length; i++) e[i] /= n;
        return e;
    }
}
