/**
 * Three real listens from a laptop microphone, run through the same code the app runs (features, model, 10 s
 * listen, rule). Each one got the wrong answer before December 2026:
 * - a recitation over loud room noise was "I do not hear a recitation" (the whole sound is steady, the voice band is not);
 * - the room alone passed as a voice (its low rumble drifts) and its best match, Abdullah Al-Juhani, scored 0.60;
 * - a microphone set too loud was "I do not hear a recitation. Move closer to the sound."
 */
import {resolve} from 'node:path';
import {beforeAll, describe, expect, it} from 'vitest';
import {ListenSession, type ListenResult} from '../../src/voice/listen-session';
import {FIXTURES, loadEmbedder, loadVoiceprints, readWav} from './helpers';

const results: Record<string, ListenResult> = {};

beforeAll(async () => {
    const embedder = await loadEmbedder(), vp = loadVoiceprints();
    for (const name of ['recitation-in-room-noise', 'room-noise', 'too-loud']) {
        const s = new ListenSession(chunk => embedder.embed(chunk), vp);
        s.push(readWav(resolve(FIXTURES, `laptop/${name}.wav`)).samples);
        results[name] = await s.finish();
    }
}, 120_000);

describe('laptop recordings, 10 s listen', () => {
    it('names the reciter over loud room noise: the old check took it for a steady noise', () => {
        const r = results['recitation-in-room-noise'];
        expect(r.noVoice).toBe(false);
        expect(r.tooLoud).toBe(false);
        expect(r.match?.id).toBe('nasser_al_qatami');
    });
    it('hears no recitation in the room alone: the old check let it pass', () => {
        const r = results['room-noise'];
        expect(r.noVoice).toBe(true);
        expect(r.match).toBeNull();
        expect(r.maybe).toBeNull();
    });
    it('room noise sounds most like one reciter, who needs a higher score than it reaches', () => {
        const best = results['room-noise'].ranked[0];
        expect(best.reciter.id).toBe('abdullah_al_juhani');
        expect(best.reciter.limit).toBe(0.66);
        expect(best.score).toBeLessThan(0.66);
    });
    it('says the sound is too loud when the microphone cuts it flat, and names nobody', () => {
        const r = results['too-loud'];
        expect(r.clipped).toBeGreaterThan(0.05);
        expect(r.tooLoud).toBe(true);
        expect(r.noVoice).toBe(false);
        expect(r.match).toBeNull();
        expect(r.maybe).toBeNull();
    });
});
