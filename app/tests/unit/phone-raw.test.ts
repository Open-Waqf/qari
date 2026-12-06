/**
 * Raw phone microphone recordings (48 kHz, as the phone delivers them) through the app's own converter,
 * then the same listen code the app runs. The 16 kHz clips of phone-recordings.test.ts skip the converter:
 * a converter that was too soft cost one name in four and no test saw it (found on 2026-12-06).
 * Five of these six clips got no name with that converter.
 */
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {beforeAll, describe, expect, it} from 'vitest';
import {ListenSession} from '../../src/voice/listen-session';
import {FIXTURES, loadEmbedder, loadVoiceprints, readWav, runResampler} from './helpers';

const clips: { file: string; reciter: string }[] = JSON.parse(readFileSync(resolve(FIXTURES, 'phone-raw/manifest.json'), 'utf-8')).clips;
const named: Record<string, string | null> = {};

beforeAll(async () => {
    const embedder = await loadEmbedder(), vp = loadVoiceprints();
    for (const c of clips) {
        const {samples, sampleRate} = readWav(resolve(FIXTURES, c.file));
        expect(sampleRate).toBe(48000);
        const heard = runResampler(sampleRate, samples);
        const s = new ListenSession(chunk => embedder.embed(chunk), vp);
        for (let i = 0; i < heard.length && !s.isFull; i += 4096) s.push(heard.subarray(i, i + 4096));
        expect(s.isFull).toBe(true);
        named[c.file] = (await s.finish()).match?.id ?? null;
    }
});

describe('raw phone recordings through the app\'s converter', () => {
    it('has the six clips', () => expect(clips.length).toBe(6));
    for (const c of clips) it(`names ${c.reciter}`, () => expect(named[c.file]).toBe(c.reciter));
});
