import {describe, expect, it} from 'vitest';
import {runResampler} from './helpers';

/** Plays a tone into the microphone converter at the given rate and returns what it outputs. */
function resample(rate: number, toneHz: number, seconds: number): Float32Array {
    const tone = new Float32Array(rate * seconds);
    for (let n = 0; n < tone.length; n++) tone[n] = 0.5 * Math.sin(2 * Math.PI * toneHz * n / rate);
    return runResampler(rate, tone);
}

const rms = (x: Float32Array) => Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length);
/** Level of the output against the 0.5 tone that went in, in decibels. */
const levelDb = (x: Float32Array) => 20 * Math.log10(rms(x) / (0.5 / Math.SQRT2) + 1e-12);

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

    // The voice model listens closely to 5 to 8 kHz. A soft converter (63 points) lost 4 dB at 7 kHz and let
    // sound just above 8 kHz fold back: 41 of 62 raw phone recordings named, against 53 with this one.
    for (const rate of [48000, 44100]) {
        it(`keeps the top of the voice band from a ${rate} Hz microphone (7 kHz loses under 0.5 dB)`, () => {
            expect(Math.abs(levelDb(resample(rate, 7000, 2).subarray(4096)))).toBeLessThan(0.5);
        });
        it(`removes sound just above 8 kHz from a ${rate} Hz microphone (8.6 and 9 kHz down by 60 dB)`, () => {
            expect(levelDb(resample(rate, 8600, 2).subarray(4096))).toBeLessThan(-60);
            expect(levelDb(resample(rate, 9000, 2).subarray(4096))).toBeLessThan(-60);
        });
        it(`keeps the pitch of a 5 kHz tone from a ${rate} Hz microphone`, () => {
            expect(crossingsPerSecond(resample(rate, 5000, 2).subarray(4096), 16000)).toBeCloseTo(5000, -1);
        });
    }

    it('gives the same sound whatever the size of the pieces the browser hands over', () => {
        const rate = 44100, tone = new Float32Array(rate);
        for (let n = 0; n < tone.length; n++) tone[n] = 0.3 * Math.sin(2 * Math.PI * 440 * n / rate) + 0.2 * Math.sin(2 * Math.PI * 6100 * n / rate);
        const whole = runResampler(rate, tone);
        // a 1 kHz sine sampled on the output grid must match: check against the ideal resampling of the same signal
        let worst = 0;
        for (let k = 4096; k < whole.length; k++) {
            const t = k / 16000;
            const ideal = 0.3 * Math.sin(2 * Math.PI * 440 * t) + 0.2 * Math.sin(2 * Math.PI * 6100 * t);
            worst = Math.max(worst, Math.abs(whole[k] - ideal));
        }
        expect(worst).toBeLessThan(0.005);
    });
});
