/**
 * The real test of the app's promise: recitations recorded by a phone microphone from a loudspeaker,
 * run through the same code the app runs (features, model in the browser runtime, 10 s listen, rule).
 * None of these clips was used to make the voiceprints.
 * Floors are set just under what was measured on 2026-12-13, and measured again with 150 reciters on 2026-12-19
 * (same right names, same right "maybe" names); "named wrong" must stay at zero.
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
const tally: Record<string, { n: number; right: number; wrong: number; removedNamed: number; top1: number; maybeRight: number; maybeWrong: number; removedMaybe: number; earlyRight: number; earlyWrong: number; seconds: number }> = {};

beforeAll(async () => {
    const embedder = await loadEmbedder(), vp = loadVoiceprints();
    for (const c of clips) {
        const {samples} = readWav(resolve(FIXTURES, c.file));
        const cache: Float32Array[] = [];
        let last: Promise<unknown> = Promise.resolve();
        const s = new ListenSession(chunk => (last = embedder.embed(chunk).then(e => (cache.push(e), e))) as Promise<Float32Array>, vp);
        let early: { at: number; id: string | undefined } | null = null;
        void s.early.then(r => early = {at: s.progress * 10, id: r.match?.id});
        // 2 s at a time, each chunk embedded before more sound comes, as on a phone: early answers can happen
        for (let i = 0; i < samples.length && !s.isFull; i += 2 * 16000) {
            s.push(samples.subarray(i, i + 2 * 16000));
            await last;
            await new Promise(res => setTimeout(res, 0));
        }
        const r = await s.finish();
        const t = (tally[c.position] ??= {n: 0, right: 0, wrong: 0, removedNamed: 0, top1: 0, maybeRight: 0, maybeWrong: 0, removedMaybe: 0, earlyRight: 0, earlyWrong: 0, seconds: 0});
        t.n++;
        const e = early as { at: number; id: string | undefined } | null;
        if (e) e.id === c.reciter ? t.earlyRight++ : t.earlyWrong++;
        t.seconds += e ? e.at : 10;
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

describe('phone recordings, 150 reciters, 10 s listen', () => {
    it('has 31 clips per position', () => {
        expect(tally.near.n).toBe(31);
        expect(tally.far.n).toBe(31);
    });
    it('never names the wrong reciter', () => {
        expect(tally.near.wrong).toBe(0);
        expect(tally.far.wrong).toBe(0);
    });
    it('names the right reciter at 30 cm (measured 29/31)', () => expect(tally.near.right).toBeGreaterThanOrEqual(28));
    it('names the right reciter at 2 m (measured 25/31)', () => expect(tally.far.right).toBeGreaterThanOrEqual(24));
    it('rarely names someone when the reciter is not in the list (measured 1/62 with 56 reciters, 2/62 with 150)', () =>
        expect(tally.near.removedNamed + tally.far.removedNamed).toBeLessThanOrEqual(2));
    it('a "maybe" name is never the wrong reciter (measured 5 right, 0 wrong of 62)', () => {
        expect(tally.near.maybeWrong + tally.far.maybeWrong).toBe(0);
        expect(tally.near.maybeRight + tally.far.maybeRight).toBeGreaterThanOrEqual(4);
    });
    // Measured 0 of 62 with 47 reciters, 2 of 62 with 56 and 0 of 62 with 150 (a second voice close behind takes the
    // "maybe" away). These are amber guesses, never "Reciter found"; the larger test gives about 2 in 100.
    it('rarely gives a "maybe" name when the reciter is not in the list (measured 0 to 2 of 62)', () =>
        expect(tally.near.removedMaybe + tally.far.removedMaybe).toBeLessThanOrEqual(2));
    it('an early answer (before 10 s) is never the wrong reciter', () => {
        expect(tally.near.earlyWrong).toBe(0);
        expect(tally.far.earlyWrong).toBe(0);
    });
    it('answers early often enough to matter (measured 29 of 62, mean wait 8.2 s)', () => {
        expect(tally.near.earlyRight + tally.far.earlyRight).toBeGreaterThanOrEqual(25);
        expect((tally.near.seconds + tally.far.seconds) / 62).toBeLessThan(8.6);
    });
});
