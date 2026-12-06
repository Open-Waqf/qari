import {describe, expect, it} from 'vitest';
import {ensureRawMic, stillCleaned} from '../../src/core/raw-mic';

/** A fake microphone track. `obeys`: whether applyConstraints really switches the cleaning. */
function track(start: Partial<MediaTrackSettings>, obeys = true) {
    let s: MediaTrackSettings = {sampleRate: 44100, ...start} as MediaTrackSettings;
    const asked: MediaTrackConstraints[] = [];
    return {
        asked,
        getSettings: () => ({...s}),
        applyConstraints: async (c: MediaTrackConstraints = {}) => {
            asked.push(c);
            if (obeys) s = {...s, ...(c as MediaTrackSettings)};
        },
    };
}

describe('ensureRawMic', () => {
    it('leaves a raw microphone alone', async () => {
        const t = track({echoCancellation: false, noiseSuppression: false, autoGainControl: false});
        const m = await ensureRawMic(t);
        expect(t.asked).toEqual([]);
        expect(m.askedAgain).toBe(false);
        expect(stillCleaned(m)).toBe(false);
        expect(m.rate).toBe(44100);
    });

    // Firefox with privacy.resistFingerprinting: the first request is dropped, all cleaning on (seen on 2026-12-06)
    it('asks the open microphone again when the browser ignored the first request', async () => {
        const t = track({echoCancellation: true, noiseSuppression: true, autoGainControl: true});
        const m = await ensureRawMic(t);
        expect(t.asked).toEqual([{echoCancellation: false, noiseSuppression: false, autoGainControl: false}]);
        expect(m.askedAgain).toBe(true);
        expect(stillCleaned(m)).toBe(false);
    });

    it('reports cleaning that stays on when the browser refuses', async () => {
        const m = await ensureRawMic(track({noiseSuppression: true}, false));
        expect(m.askedAgain).toBe(true);
        expect(m.noiseSuppression).toBe(true);
        expect(stillCleaned(m)).toBe(true);
    });

    it('does not fail when the browser throws on the second request', async () => {
        const t = {getSettings: () => ({autoGainControl: true}) as MediaTrackSettings, applyConstraints: () => Promise.reject(new Error('no'))};
        const m = await ensureRawMic(t);
        expect(stillCleaned(m)).toBe(true);
    });

    it('counts settings the browser does not report as off', async () => {
        expect(stillCleaned(await ensureRawMic(track({})))).toBe(false);
        expect(stillCleaned(null)).toBe(false);
    });
});
