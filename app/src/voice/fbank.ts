/**
 * Kaldi-compatible log mel filterbank features, as the voice model expects:
 * 16 kHz, 25 ms frames every 10 ms, Hamming window, 80 mel bins, no dither, then mean subtraction.
 * Must match tools/qari_voice.py fbank(); tests/unit/fbank.test.ts checks it against the Python reference.
 */
export const SAMPLE_RATE = 16000;
export const NUM_BINS = 80;
const FRAME = 400, SHIFT = 160, FFT = 512, PREEMPH = 0.97, LOW_HZ = 20, EPS = 1.1920928955078125e-7;

const mel = (hz: number) => 1127 * Math.log(1 + hz / 700);

const WINDOW = Float64Array.from({length: FRAME}, (_, i) => 0.54 - 0.46 * Math.cos((2 * Math.PI * i) / (FRAME - 1)));

/** Per mel bin: first FFT bin and the triangle weights from there. */
const FILTERS = (() => {
    const lo = mel(LOW_HZ), hi = mel(SAMPLE_RATE / 2), delta = (hi - lo) / (NUM_BINS + 1), binHz = SAMPLE_RATE / FFT;
    const out: { start: number; weights: Float64Array }[] = [];
    for (let b = 0; b < NUM_BINS; b++) {
        const left = lo + b * delta, center = left + delta, right = center + delta;
        let start = -1;
        const w: number[] = [];
        for (let i = 0; i < FFT / 2; i++) {
            const m = mel(binHz * i);
            if (m > left && m < right) {
                if (start < 0) start = i;
                w.push(m <= center ? (m - left) / (center - left) : (right - m) / (right - center));
            }
        }
        out.push({start: Math.max(start, 0), weights: Float64Array.from(w)});
    }
    return out;
})();

// Radix-2 FFT tables for N = 512
const REV = (() => {
    const r = new Uint16Array(FFT), bits = Math.log2(FFT);
    for (let i = 0; i < FFT; i++) {
        let x = i, y = 0;
        for (let b = 0; b < bits; b++) {
            y = (y << 1) | (x & 1);
            x >>= 1;
        }
        r[i] = y;
    }
    return r;
})();
const COS = Float64Array.from({length: FFT / 2}, (_, i) => Math.cos((2 * Math.PI * i) / FFT));
const SIN = Float64Array.from({length: FFT / 2}, (_, i) => Math.sin((2 * Math.PI * i) / FFT));

function fftInPlace(re: Float64Array, im: Float64Array) {
    for (let i = 0; i < FFT; i++) {
        const j = REV[i];
        if (j > i) {
            const t = re[i];
            re[i] = re[j];
            re[j] = t;
        }
    }
    for (let size = 2; size <= FFT; size <<= 1) {
        const half = size >> 1, step = FFT / size;
        for (let s = 0; s < FFT; s += size) {
            for (let k = 0; k < half; k++) {
                const c = COS[k * step], sn = -SIN[k * step], a = s + k, b = a + half;
                const tr = re[b] * c - im[b] * sn, ti = re[b] * sn + im[b] * c;
                re[b] = re[a] - tr;
                im[b] = im[a] - ti;
                re[a] += tr;
                im[a] += ti;
            }
        }
    }
}

export function numFrames(samples: number): number {
    return samples < FRAME ? 0 : 1 + Math.floor((samples - FRAME) / SHIFT);
}

/**
 * @param signal mono audio at 16 kHz, values in [-1, 1]
 * @returns row-major [frames x 80] features, mean-subtracted per bin
 */
export function fbank(signal: Float32Array): { data: Float32Array; frames: number } {
    const frames = numFrames(signal.length);
    const data = new Float32Array(frames * NUM_BINS);
    const re = new Float64Array(FFT), im = new Float64Array(FFT), power = new Float64Array(FFT / 2);
    for (let f = 0; f < frames; f++) {
        const off = f * SHIFT;
        let mean = 0;
        for (let i = 0; i < FRAME; i++) {
            re[i] = signal[off + i] * 32768;
            mean += re[i];
        }
        mean /= FRAME;
        for (let i = 0; i < FRAME; i++) re[i] -= mean;
        for (let i = FRAME - 1; i > 0; i--) re[i] -= PREEMPH * re[i - 1];
        re[0] -= PREEMPH * re[0];
        for (let i = 0; i < FRAME; i++) re[i] *= WINDOW[i];
        re.fill(0, FRAME);
        im.fill(0);
        fftInPlace(re, im);
        for (let i = 0; i < FFT / 2; i++) power[i] = re[i] * re[i] + im[i] * im[i];
        for (let b = 0; b < NUM_BINS; b++) {
            const {start, weights} = FILTERS[b];
            let e = 0;
            for (let k = 0; k < weights.length; k++) e += weights[k] * power[start + k];
            data[f * NUM_BINS + b] = Math.log(Math.max(e, EPS));
        }
    }
    for (let b = 0; b < NUM_BINS; b++) {
        let m = 0;
        for (let f = 0; f < frames; f++) m += data[f * NUM_BINS + b];
        m /= Math.max(1, frames);
        for (let f = 0; f < frames; f++) data[f * NUM_BINS + b] -= m;
    }
    return {data, frames};
}
