import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {describe, expect, it} from 'vitest';

/** Runs the microphone worklet outside a browser: plays a tone at the given rate and returns what it outputs. */
function resample(rate: number, toneHz: number, seconds: number): Float32Array {
    const code = readFileSync(resolve(import.meta.dirname, '../../public/processors/resampler-processor.js'), 'utf-8');
    const chunks: Float32Array[] = [];
    let Processor: any;
    class AudioWorkletProcessor {
        port = {postMessage: (c: Float32Array) => chunks.push(c)};
    }
    new Function('AudioWorkletProcessor', 'registerProcessor', 'sampleRate', code)(AudioWorkletProcessor, (_: string, p: any) => Processor = p, rate);
    const node = new Processor();
    const block = new Float32Array(128);
    for (let n = 0; n < rate * seconds; n += 128) {
        for (let i = 0; i < 128; i++) block[i] = 0.5 * Math.sin(2 * Math.PI * toneHz * (n + i) / rate);
        node.process([[block]]);
    }
    const out = new Float32Array(chunks.length * 4096);
    chunks.forEach((c, i) => out.set(c, i * 4096));
    return out;
}

const rms = (x: Float32Array) => Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length);

function crossingsPerSecond(x: Float32Array, rate: number) {
    let n = 0;
    for (let i = 1; i < x.length; i++) if (x[i - 1] < 0 && x[i] >= 0) n++;
    return n / (x.length / rate);
}

describe('microphone resampler (to 16 kHz)', () => {
    for (const rate of [48000, 44100, 16000]) {
        it(`keeps a 1 kHz tone from a ${rate} Hz microphone: same pitch, same level, right length`, () => {
            const out = resample(rate, 1000, 3);
            expect(out.length).toBeGreaterThan(16000 * 3 - 4096 - 64); // all but the last unfinished chunk
            expect(out.length).toBeLessThanOrEqual(16000 * 3);
            const steady = out.subarray(4096); // skip the filter warm-up
            expect(crossingsPerSecond(steady, 16000)).toBeCloseTo(1000, -1);
            expect(rms(steady)).toBeCloseTo(0.5 / Math.SQRT2, 2);
        });
    }

    it('removes sound above 8 kHz instead of folding it into the voice range', () => {
        const out = resample(48000, 11000, 2).subarray(4096);
        expect(rms(out)).toBeLessThan(0.01);
    });
});
