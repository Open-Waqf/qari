import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {describe, expect, it} from 'vitest';
import {FIXTURES, readWav} from './helpers';
import {SAMPLE_RATE} from '../../src/voice/fbank';
import {DEFAULT_LISTEN, ListenSession} from '../../src/voice/listen-session';
import {unitMean, type VoiceprintFile, Voiceprints} from '../../src/voice/voiceprints';

function file(threshold = 0.6): VoiceprintFile {
    // two reciters with voiceprints along x and y; reciter A also has a second print between them
    const rows = [[1, 0, 0], [0, 1, 0], [Math.SQRT1_2, 0, Math.SQRT1_2]];
    const bytes = new Uint8Array(new Float32Array(rows.flat()).buffer);
    return {
        version: 1, model: 'test', dim: 3, threshold,
        reciters: [{id: 'a', en: 'A', ar: 'ا'}, {id: 'b', en: 'B', ar: 'ب'}],
        prints: [{r: 0, src: 's', phone: false}, {r: 1, src: 's', phone: false}, {r: 0, src: 's', phone: true}],
        data: btoa(String.fromCharCode(...bytes)),
    };
}

describe('Voiceprints.decide', () => {
    const vp = new Voiceprints(file());
    it('names the best reciter at or above the threshold', () => {
        expect(vp.decide(Float32Array.of(0, 1, 0)).match?.id).toBe('b');
    });
    it('uses the best of a reciter\'s several voiceprints', () => {
        const d = vp.decide(Float32Array.of(0, 0, 1));
        expect(d.ranked[0].reciter.id).toBe('a');
        expect(d.ranked[0].score).toBeCloseTo(Math.SQRT1_2, 5);
        expect(d.match?.id).toBe('a');
    });
    it('says no name when the best score is under the threshold', () => {
        const d = new Voiceprints(file(0.8)).decide(Float32Array.of(0, 0, 1));
        expect(d.match).toBeNull();
        expect(d.ranked[0].reciter.id).toBe('a');
    });
    it('gives no name when two reciters score about the same, even above the threshold (lead rule)', () => {
        const d = vp.decide(Float32Array.of(Math.SQRT1_2, Math.SQRT1_2, 0));
        expect(d.ranked[0].score).toBeGreaterThan(0.6);
        expect(d.match).toBeNull();
        expect(d.unsure).toBe(true);
    });
    it('names a reciter that is clearly ahead of the second', () => {
        const d = vp.decide(Float32Array.of(0.8, 0.6, 0));
        expect(d.ranked[0].score - d.ranked[1].score).toBeGreaterThanOrEqual(0.05);
        expect(d.match?.id).toBe('a');
        expect(d.unsure).toBe(false);
    });
    it('a near miss is "unsure", never a found reciter', () => {
        const d = new Voiceprints(file(0.8)).decide(Float32Array.of(0, 0, 1));
        expect(d.match).toBeNull();
        expect(d.unsure).toBe(true);
    });
    it('a near miss far ahead of the second reciter (0.10) gives a "maybe" name', () => {
        // A scores 0.707, B scores 0: under the 0.8 threshold, far ahead
        const d = new Voiceprints(file(0.8)).decide(Float32Array.of(0, 0, 1));
        expect(d.match).toBeNull();
        expect(d.maybe?.id).toBe('a');
    });
    it('a near miss with the second reciter close behind gives no "maybe" name', () => {
        // A 0.59, B 0.52: unsure, lead 0.07 (enough for a name above the threshold, not for a guess under it)
        const d = vp.decide(Float32Array.of(0.59, 0.52, 0));
        expect(d.unsure).toBe(true);
        expect(d.maybe).toBeNull();
    });
    it('never gives a "maybe" name with a found reciter, or for a far miss', () => {
        expect(vp.decide(Float32Array.of(0, 1, 0)).maybe).toBeNull();          // found
        expect(vp.decide(Float32Array.of(0.3, 0, 0)).maybe).toBeNull();        // 0.3: far miss, although far ahead
    });
    it('a far miss is not "unsure"', () => {
        const d = vp.decide(Float32Array.of(1, 0, 0), 'a');
        expect(d.match).toBeNull();
        expect(d.unsure).toBe(false);
    });
    it('can leave a reciter out', () => {
        expect(vp.decide(Float32Array.of(1, 0, 0), 'a').match).toBeNull();
    });
    it('rejects a damaged file', () => {
        expect(() => new Voiceprints({...file(), dim: 4})).toThrow();
    });
    it('a reciter with his own higher limit is not named under it, only shown as "maybe"', () => {
        const f = file();
        f.reciters[1].limit = 0.66; // B needs 0.66, A the list's 0.6
        const strict = new Voiceprints(f);
        const under = strict.decide(Float32Array.of(0, 0.63, 0));
        expect(under.match).toBeNull();
        expect(under.maybe?.id).toBe('b');
        expect(strict.decide(Float32Array.of(0, 0.7, 0)).match?.id).toBe('b');
        expect(strict.decide(Float32Array.of(0.63, 0, 0)).match?.id).toBe('a');
    });
    it('a reciter\'s own limit never lowers the list\'s threshold', () => {
        const f = file(0.8);
        f.reciters[1].limit = 0.66;
        expect(new Voiceprints(f).decide(Float32Array.of(0, 0.7, 0)).match).toBeNull();
    });
    it('a voiceprint with its own limit uses that one, the reciter\'s other voiceprints keep his', () => {
        const f = file();
        f.reciters[1].limit = 0.66;
        const row = f.prints.findIndex(p => p.r === 1);
        f.prints[row].limit = 0.6;
        expect(new Voiceprints(f).decide(Float32Array.of(0, 0.63, 0)).match?.id).toBe('b');
        f.prints[row].limit = 0.5; // never under the list's threshold
        expect(new Voiceprints(f).decide(Float32Array.of(0, 0.55, 0)).match).toBeNull();
        delete f.prints[row].limit;
        expect(new Voiceprints(f).decide(Float32Array.of(0, 0.63, 0)).match).toBeNull();
    });
    it('unitMean returns a unit vector', () => {
        const m = unitMean([Float32Array.of(1, 0, 0), Float32Array.of(0, 1, 0)]);
        expect(Math.hypot(...m)).toBeCloseTo(1, 5);
    });
});

describe('ListenSession', () => {
    const vp = new Voiceprints(file());
    const tone = (n: number, amp: number) => Float32Array.from({length: n}, (_, i) => amp * Math.sin(i / 5));
    // a tone that swells and stops four times a second, like syllables
    const voiceLike = (n: number, amp: number) => Float32Array.from({length: n}, (_, i) => amp * Math.sin(i / 5) * Math.max(0, Math.sin(2 * Math.PI * 4 * i / SAMPLE_RATE)));

    it('embeds four 4 s chunks, 2 s apart, over a 10 s listen fed in small blocks', async () => {
        const lengths: number[] = [];
        const s = new ListenSession(async c => (lengths.push(c.length), Float32Array.of(0, 1, 0)), vp);
        const voice = voiceLike(11 * SAMPLE_RATE, 0.1);
        let full = false, fed = 0;
        while (!full) {
            full = s.push(voice.subarray(fed, fed + 4096));
            fed += 4096;
        }
        expect(fed).toBeGreaterThanOrEqual(10 * SAMPLE_RATE);
        expect(s.progress).toBe(1);
        const r = await s.finish();
        expect(lengths).toEqual([4, 4, 4, 4].map(x => x * SAMPLE_RATE));
        expect(r.match?.id).toBe('b');
        expect(r.noVoice).toBe(false);
    });

    it('ignores audio after the listen is full', () => {
        const s = new ListenSession(async () => Float32Array.of(1, 0, 0), vp);
        expect(s.push(tone(11 * SAMPLE_RATE, 0.1))).toBe(true);
        expect(s.push(tone(SAMPLE_RATE, 0.1))).toBe(true);
        expect(s.progress).toBe(1);
    });

    describe('"I do not hear a recitation" (noVoice)', () => {
        const noMatch = async () => Float32Array.of(0.5, 0.5, Math.SQRT1_2); // best score 0.85 < 0.9
        const strict = new Voiceprints(file(0.9));
        const result = async (audio: Float32Array, embed = noMatch, prints = strict) => {
            const s = new ListenSession(embed, prints);
            s.push(audio);
            return s.finish();
        };

        it('is reported for almost no sound', async () => {
            expect((await result(tone(10 * SAMPLE_RATE, 0.0001))).noVoice).toBe(true);
        });
        it('is reported for a loud but steady sound (a fan, a hum): the old rule called this "not in my list"', async () => {
            const r = await result(tone(10 * SAMPLE_RATE, 0.05));
            expect(r.match).toBeNull();
            expect(r.noVoice).toBe(true);
        });
        it('is not reported for a sound that rises and falls like a voice', async () => {
            const r = await result(voiceLike(10 * SAMPLE_RATE, 0.05));
            expect(r.match).toBeNull();
            expect(r.noVoice).toBe(false);
        });
        const perfectScore = async () => Float32Array.of(0, 1, 0);
        it('gives no name for almost no sound, even with a perfect score', async () => {
            const r = await result(tone(10 * SAMPLE_RATE, 0.0001), perfectScore, vp);
            expect(r.match).toBeNull();
            expect(r.noVoice).toBe(true);
        });
        it('gives no name for the room noise of a real phone: the old rule named a reciter (score 0.605)', async () => {
            const r = await result(readWav(resolve(FIXTURES, 'phone/room-noise.wav')).samples, perfectScore, vp);
            expect(r.match).toBeNull();
            expect(r.noVoice).toBe(true);
        });
        it('still names the reciter when a voice is heard', async () => {
            const r = await result(voiceLike(10 * SAMPLE_RATE, 0.05), perfectScore, vp);
            expect(r.match).not.toBeNull();
            expect(r.noVoice).toBe(false);
        });
        it('is reported for a low rumble that drifts: the old rule, on the whole sound, took it for a voice', async () => {
            // a 60 Hz rumble that swells and fades every two seconds, and a faint steady whistle
            const rumble = Float32Array.from({length: 10 * SAMPLE_RATE}, (_, i) => {
                const t = i / SAMPLE_RATE;
                return 0.05 * Math.sin(2 * Math.PI * 60 * t) * (1 + 0.9 * Math.sin(2 * Math.PI * 0.5 * t)) + 0.005 * Math.sin(2 * Math.PI * 1000 * t);
            });
            const r = await result(rumble, perfectScore, vp);
            expect(r.noVoice).toBe(true);
            expect(r.match).toBeNull();
        });
        it('is reported for the room noise of a real laptop: the old rule let it pass (loud/soft 4.8 on the whole sound)', async () => {
            const r = await result(readWav(resolve(FIXTURES, 'laptop/room-noise.wav')).samples, perfectScore, vp);
            expect(r.steadiness).toBeLessThan(2.5);
            expect(r.noVoice).toBe(true);
            expect(r.match).toBeNull();
        });
        it('is not reported for a real recitation over loud room noise: the old rule blocked it (loud/soft 1.9 on the whole sound)', async () => {
            const r = await result(readWav(resolve(FIXTURES, 'laptop/recitation-in-room-noise.wav')).samples, perfectScore, vp);
            expect(r.steadiness).toBeGreaterThan(2.5);
            expect(r.noVoice).toBe(false);
            expect(r.match).not.toBeNull();
        });
        it('is not reported for any of the real phone recordings, near or far', async () => {
            const manifest = JSON.parse(readFileSync(resolve(FIXTURES, 'phone/manifest.json'), 'utf-8'));
            const flagged: string[] = [];
            for (const clip of manifest.clips) {
                if ((await result(readWav(resolve(FIXTURES, clip.file)).samples)).noVoice) flagged.push(clip.file);
            }
            expect(manifest.clips.length).toBe(62);
            expect(flagged).toEqual([]);
        });
    });

    describe('"The sound is too loud" (tooLoud)', () => {
        // the voice-like tone, made too loud for the microphone: everything over full scale is cut flat
        const cut = (amp: number) => voiceLike(10 * SAMPLE_RATE, amp).map(v => Math.max(-1, Math.min(1, v)));
        const light = cut(1.1), heavy = cut(1.5); // 3.6% and 12% of the samples at full scale
        const clearMatch = async () => Float32Array.of(0, 1, 0), noMatch = async () => Float32Array.of(0.5, 0.5, Math.SQRT1_2);
        const result = async (audio: Float32Array, embed: () => Promise<Float32Array>, prints = vp) => {
            const s = new ListenSession(embed, prints);
            s.push(audio);
            return s.finish();
        };

        it('is not reported for a normal listen', async () => {
            const r = await result(voiceLike(10 * SAMPLE_RATE, 0.05), clearMatch);
            expect(r.clipped).toBe(0);
            expect(r.tooLoud).toBe(false);
            expect(r.match?.id).toBe('b');
        });
        it('gives no name when much of the sound is cut flat (5% or more), even with a perfect score', async () => {
            const r = await result(heavy, clearMatch);
            expect(r.clipped).toBeGreaterThan(0.05);
            expect(r.tooLoud).toBe(true);
            expect(r.match).toBeNull();
            expect(r.maybe).toBeNull();
            expect(r.noVoice).toBe(false);
        });
        it('keeps a clear name when only a little is cut flat (1% to 5%)', async () => {
            const r = await result(light, clearMatch);
            expect(r.clipped).toBeGreaterThan(0.01);
            expect(r.clipped).toBeLessThan(0.05);
            expect(r.tooLoud).toBe(false);
            expect(r.match?.id).toBe('b');
        });
        it('says "too loud" instead of "not sure" or a "maybe" when a little is cut flat and there is no name', async () => {
            const r = await result(light, noMatch, new Voiceprints(file(0.9)));
            expect(r.tooLoud).toBe(true);
            expect(r.unsure).toBe(false);
            expect(r.maybe).toBeNull();
            expect(r.noVoice).toBe(false);
        });
        it('says "too loud", not "I do not hear a recitation", for a steady sound cut flat', async () => {
            const r = await result(tone(10 * SAMPLE_RATE, 1.5).map(v => Math.max(-1, Math.min(1, v))), clearMatch);
            expect(r.tooLoud).toBe(true);
            expect(r.noVoice).toBe(false);
            expect(r.match).toBeNull();
        });
        it('never answers early when much of the sound is cut flat', async () => {
            const s = new ListenSession(clearMatch, vp);
            let early = false;
            void s.early.then(() => early = true);
            for (let i = 0; i < heavy.length; i += 2 * SAMPLE_RATE) {
                s.push(heavy.subarray(i, i + 2 * SAMPLE_RATE));
                await new Promise(r => setTimeout(r, 0));
            }
            expect(early).toBe(false);
            expect((await s.finish()).tooLoud).toBe(true);
        });
    });

    describe('early answer', () => {
        /** Feeds 10 s in 2 s steps and lets each chunk be embedded before the next step, as on a phone. */
        async function listen(embedding: number[], audio = voiceLike(10 * SAMPLE_RATE, 0.05), prints = vp) {
            const s = new ListenSession(async () => Float32Array.from(embedding), prints);
            let earlyAt: number | null = null;
            void s.early.then(() => earlyAt = s.progress * 10);
            for (let i = 0; i < audio.length; i += 2 * SAMPLE_RATE) {
                s.push(audio.subarray(i, i + 2 * SAMPLE_RATE));
                await new Promise(r => setTimeout(r, 0));
            }
            return {earlyAt, final: await s.finish(), early: earlyAt === null ? null : await s.early};
        }

        it('names a clear match after the first 4 s chunk', async () => {
            const r = await listen([0, 1, 0]); // B scores 1, A scores 0
            expect(r.earlyAt).toBe(4);
            expect(r.early?.match?.id).toBe('b');
            expect(r.early?.noVoice).toBe(false);
        });
        it('waits the full listen when the second reciter is close (lead under 0.15), even if a name is given at the end', async () => {
            const r = await listen([0.75, 0.66, 0]); // A 0.75, B 0.66: lead 0.09
            expect(r.earlyAt).toBeNull();
            expect(r.final.match?.id).toBe('a');
        });
        it('waits the full listen when the score is under 0.70, even if a name is given at the end', async () => {
            const r = await listen([0, 0.66, -0.75]); // B 0.66, far ahead
            expect(r.earlyAt).toBeNull();
            expect(r.final.match?.id).toBe('b');
        });
        it('never answers early for a steady hum, even with a perfect score', async () => {
            const r = await listen([0, 1, 0], tone(10 * SAMPLE_RATE, 0.05));
            expect(r.earlyAt).toBeNull();
            expect(r.final.noVoice).toBe(true);
        });
        it('never answers early for a "maybe"', async () => {
            // A scores 0.707, far ahead of B, but under a 0.8 threshold: a "maybe" at the end, never early
            const r = await listen([0, 0, 1], undefined, new Voiceprints(file(0.8)));
            expect(r.earlyAt).toBeNull();
            expect(r.final.maybe?.id).toBe('a');
        });
    });

    it('reports provisional candidates while listening', async () => {
        const seen: string[] = [];
        const s = new ListenSession(async () => Float32Array.of(1, 0, 0), vp, DEFAULT_LISTEN, d => seen.push(d.ranked[0].reciter.id));
        s.push(tone(10 * SAMPLE_RATE, 0.1));
        await s.finish();
        expect(seen.length).toBe(4);
        expect(new Set(seen)).toEqual(new Set(['a']));
    });
});
