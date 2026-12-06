import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import * as ort from 'onnxruntime-web/wasm';
import {Embedder} from '../../src/voice/embedder';
import {type VoiceprintFile, Voiceprints} from '../../src/voice/voiceprints';

export const FIXTURES = resolve(__dirname, '../fixtures');
const MODELS = resolve(__dirname, '../../public/models');

/** Reads a 16-bit PCM mono WAV into floats. */
export function readWav(path: string): { samples: Float32Array; sampleRate: number } {
    const b = readFileSync(path);
    let off = 12, sampleRate = 0;
    while (off < b.length) {
        const id = b.toString('ascii', off, off + 4), size = b.readUInt32LE(off + 4);
        if (id === 'fmt ') sampleRate = b.readUInt32LE(off + 12);
        if (id === 'data') {
            const n = Math.floor(Math.min(size, b.length - off - 8) / 2), samples = new Float32Array(n);
            for (let i = 0; i < n; i++) samples[i] = b.readInt16LE(off + 8 + i * 2) / 32768;
            return {samples, sampleRate};
        }
        off += 8 + size + (size % 2);
    }
    throw new Error(`No data chunk in ${path}`);
}

export function loadVoiceprints(): Voiceprints {
    return new Voiceprints(JSON.parse(readFileSync(resolve(MODELS, 'voiceprints.json'), 'utf-8')) as VoiceprintFile);
}

let embedder: Promise<Embedder> | null = null;

export function loadEmbedder(): Promise<Embedder> {
    ort.env.wasm.numThreads = 1;
    return embedder ??= Embedder.create(ort as any, new Uint8Array(readFileSync(resolve(MODELS, 'voice.onnx'))));
}

/**
 * Runs the app's microphone converter (the audio worklet) outside a browser: microphone samples at `rate` in,
 * the 16 kHz samples the voice code receives out (whole 4096-sample chunks, like in the app).
 */
export function runResampler(rate: number, input: Float32Array): Float32Array {
    const code = readFileSync(resolve(__dirname, '../../public/processors/resampler-processor.js'), 'utf-8');
    const chunks: Float32Array[] = [];
    let Processor: any;

    class AudioWorkletProcessor {
        port = {postMessage: (c: Float32Array) => chunks.push(c)};
    }

    new Function('AudioWorkletProcessor', 'registerProcessor', 'sampleRate', code)(AudioWorkletProcessor, (_: string, p: any) => Processor = p, rate);
    const node = new Processor();
    for (let n = 0; n + 128 <= input.length; n += 128) node.process([[input.subarray(n, n + 128)]]);
    const out = new Float32Array(chunks.length * 4096);
    chunks.forEach((c, i) => out.set(c, i * 4096));
    return out;
}
