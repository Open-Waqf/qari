/**
 * The real test of the app's promise: recitations recorded by a phone microphone from a loudspeaker,
 * run through the same code the app runs (features, model in the browser runtime, 10 s listen, rule).
 * None of these clips was used to make the voiceprints.
 * Floors are set just under what was measured on 2026-12-13; "named wrong" must stay at zero.
 */
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {beforeAll, describe, expect, it} from 'vitest';
import {ListenSession} from '../../src/voice/listen-session';
import {FIXTURES, loadEmbedder, loadVoiceprints, readWav} from './helpers';

interface Clip {
    file: string;
    position: string;
    reciter: string;
}

const clips: Clip[] = JSON.parse(readFileSync(resolve(FIXTURES, 'phone/manifest.json'), 'utf-8')).clips;
const tally: Record<string, { n: number; right: number; wrong: number; removedNamed: number; top1: number; maybeRight: number; maybeWrong: number; removedMaybe: number }> = {};

beforeAll(async () => {
    const embedder = await loadEmbedder(), vp = loadVoiceprints();
    for (const c of clips) {
        const {samples} = readWav(resolve(FIXTURES, c.file));
        const cache: Float32Array[] = [];
        const s = new ListenSession(async chunk => (cache.push(await embedder.embed(chunk)), cache[cache.length - 1]), vp);
        for (let i = 0; i < samples.length; i += 4096) s.push(samples.subarray(i, i + 4096));
        const r = await s.finish();
        const t = (tally[c.position] ??= {n: 0, right: 0, wrong: 0, removedNamed: 0, top1: 0, maybeRight: 0, maybeWrong: 0, removedMaybe: 0});
        t.n++;
        if (r.ranked[0].reciter.id === c.reciter) t.top1++;
        if (r.match) r.match.id === c.reciter ? t.right++ : t.wrong++;
        if (r.maybe) r.maybe.id === c.reciter ? t.maybeRight++ : t.maybeWrong++;
        // take the true reciter out of the list: the app must then give no name
        const {unitMean} = await import('../../src/voice/voiceprints');
        const without = vp.decide(unitMean(cache), c.reciter);
        if (without.match) t.removedNamed++;
        if (without.maybe && !r.noVoice) t.removedMaybe++;
    }
    console.log(tally);
});

describe('phone recordings, 56 reciters, 10 s listen', () => {
    it('has 31 clips per position', () => {
        expect(tally.near.n).toBe(31);
        expect(tally.far.n).toBe(31);
    });
    it('never names the wrong reciter', () => {
        expect(tally.near.wrong).toBe(0);
        expect(tally.far.wrong).toBe(0);
    });
    it('names the right reciter at 30 cm (measured 28/31)', () => expect(tally.near.right).toBeGreaterThanOrEqual(27));
    it('names the right reciter at 2 m (measured 25/31)', () => expect(tally.far.right).toBeGreaterThanOrEqual(24));
    it('rarely names someone when the reciter is not in the list (measured 1/62 with the lead rule, 2/62 without)', () =>
        expect(tally.near.removedNamed + tally.far.removedNamed).toBeLessThanOrEqual(2));
    it('a "maybe" name is never the wrong reciter (measured 6 right, 0 wrong of 62)', () => {
        expect(tally.near.maybeWrong + tally.far.maybeWrong).toBe(0);
        expect(tally.near.maybeRight + tally.far.maybeRight).toBeGreaterThanOrEqual(4);
    });
    // Measured 0 of 62 with 47 reciters and 2 of 62 with 56: more voices in the list means a stranger is more often
    // close to one of them. These are amber guesses, never "Reciter found"; the larger test gives about 3 in 100.
    it('rarely gives a "maybe" name when the reciter is not in the list (measured 2 of 62)', () =>
        expect(tally.near.removedMaybe + tally.far.removedMaybe).toBeLessThanOrEqual(2));
});
