import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {describe, expect, it} from 'vitest';
import {fbank, NUM_BINS, SAMPLE_RATE} from '../../src/voice/fbank';
import {FIXTURES, loadEmbedder, readWav} from './helpers';

const golden = JSON.parse(readFileSync(resolve(FIXTURES, 'golden.json'), 'utf-8'));
const clip = readWav(resolve(FIXTURES, golden.file));
const piece = clip.samples.slice(golden.start_s * SAMPLE_RATE, (golden.start_s + golden.seconds) * SAMPLE_RATE);

describe('features match the Python reference', () => {
    it('fixture is 16 kHz', () => expect(clip.sampleRate).toBe(SAMPLE_RATE));

    it('fbank frames and values', () => {
        const {data, frames} = fbank(piece);
        expect(frames).toBe(golden.frames);
        let worst = 0;
        golden.fbank_first_frames.forEach((row: number[], f: number) =>
            row.forEach((v, b) => (worst = Math.max(worst, Math.abs(v - data[f * NUM_BINS + b])))));
        golden.fbank_last_frame.forEach((v: number, b: number) =>
            (worst = Math.max(worst, Math.abs(v - data[(frames - 1) * NUM_BINS + b]))));
        expect(worst).toBeLessThan(0.01);
    });

    it('embedding from the browser runtime', async () => {
        const e = await (await loadEmbedder()).embed(piece);
        let dot = 0;
        for (let i = 0; i < e.length; i++) dot += e[i] * golden.embedding[i];
        expect(e.length).toBe(256);
        expect(dot).toBeGreaterThan(0.999);
    });
});
