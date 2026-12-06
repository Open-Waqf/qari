import {mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import {encodeWav} from '../../src/core/wav';
import {readWav} from './helpers';

describe('encodeWav (debug mode: save what was heard)', () => {
    it('writes a 16 kHz mono file that reads back as the same sound', async () => {
        const sound = Float32Array.from({length: 16000}, (_, i) => 0.5 * Math.sin(i / 7));
        const file = join(mkdtempSync(join(tmpdir(), 'qari-wav-')), 'heard.wav');
        writeFileSync(file, Buffer.from(await encodeWav(sound, 16000).arrayBuffer()));
        const back = readWav(file);
        expect(back.sampleRate).toBe(16000);
        expect(back.samples.length).toBe(16000);
        let worst = 0;
        for (let i = 0; i < sound.length; i++) worst = Math.max(worst, Math.abs(back.samples[i] - sound[i]));
        expect(worst).toBeLessThan(1 / 16000); // 16-bit steps
    });
    it('cuts sound that is too loud instead of wrapping it around', async () => {
        const file = join(mkdtempSync(join(tmpdir(), 'qari-wav-')), 'loud.wav');
        writeFileSync(file, Buffer.from(await encodeWav(Float32Array.of(2, -2), 16000).arrayBuffer()));
        const {samples} = readWav(file);
        expect(samples[0]).toBeGreaterThan(0.99);
        expect(samples[1]).toBeLessThan(-0.99);
    });
});
