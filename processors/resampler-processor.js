/**
 * Turns the microphone sound (48 kHz, 44.1 kHz, ...) into the 16 kHz the voice model works on.
 *
 * It must be sharp. The voiceprints are made from sound converted by a studio-grade converter, and the voice
 * model listens closely to the top of the band (5 to 8 kHz). Measured on 6 December 2026 with 62 raw phone
 * recordings: a soft converter (63 points) named 41 reciters, this one 54, the studio-grade one 55.
 *
 * How: every output sample is a weighted sum of the microphone samples around its exact moment. The weights
 * are a low-pass filter (windowed sinc, Kaiser window) cut just under 8 kHz, so nothing above 8 kHz is left
 * to fold back into the voice range. The filter is stored for PHASES positions between two microphone
 * samples; a moment between two stored positions blends the two nearest.
 */
class ResamplerProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.TARGET = 16000;
        // Filter length when the microphone runs at 48 kHz (other rates: same length in time).
        this.TAPS_AT_48K = 255;
        // Where the filter is half way down, as a share of the top of the narrower band (8 kHz for a normal microphone).
        this.CUTOFF = 7500 / 8000;
        this.KAISER_BETA = 8;
        this.PHASES = 256;

        this.rate = 0;       // microphone rate the filter was built for
        this.table = null;   // (PHASES + 1) rows of `taps` weights
        this.taps = 0;
        this.half = 0;
        this.step = 1;       // microphone samples per output sample
        this.input = new Float32Array(8192);
        this.inputLen = 0;
        this.pos = 0;        // moment of the next output sample, in microphone samples from the start of `input`

        this.out = new Float32Array(16384);
        this.outLen = 0;
    }

    /** Modified Bessel function of the first kind, order 0 (for the Kaiser window). */
    bessel0(x) {
        let sum = 1, term = 1;
        for (let k = 1; k < 40; k++) {
            term *= (x / (2 * k)) * (x / (2 * k));
            sum += term;
            if (term < 1e-12 * sum) break;
        }
        return sum;
    }

    build(rate) {
        this.rate = rate;
        this.step = rate / this.TARGET;
        let taps = Math.round(this.TAPS_AT_48K * rate / 48000);
        if (taps % 2 === 0) taps++;
        taps = Math.max(taps, 31);
        const half = (taps - 1) / 2;
        // cut-off as a share of the microphone rate
        const fc = this.CUTOFF * Math.min(rate, this.TARGET) / 2 / rate;
        const i0Beta = this.bessel0(this.KAISER_BETA);
        const table = new Float32Array((this.PHASES + 1) * taps);
        for (let p = 0; p <= this.PHASES; p++) {
            const frac = p / this.PHASES; // the output moment lies `frac` after microphone sample `centre`
            let sum = 0;
            for (let k = 0; k < taps; k++) {
                const d = k - half - frac; // distance from the output moment to this microphone sample
                const x = 2 * fc * d;
                const sinc = x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);
                const r = d / (half + 1);
                const w = Math.abs(r) >= 1 ? 0 : this.bessel0(this.KAISER_BETA * Math.sqrt(1 - r * r)) / i0Beta;
                const v = 2 * fc * sinc * w;
                table[p * taps + k] = v;
                sum += v;
            }
            for (let k = 0; k < taps; k++) table[p * taps + k] /= sum; // same loudness at every position
        }
        this.table = table;
        this.taps = taps;
        this.half = half;
        // Start with silence before the first sample, so the first output sits on the first microphone sample.
        this.input.fill(0);
        this.inputLen = half;
        this.pos = half;
    }

    pushOut(sample) {
        if (this.outLen >= this.out.length) {
            const bigger = new Float32Array(this.out.length * 2);
            bigger.set(this.out);
            this.out = bigger;
        }
        this.out[this.outLen++] = sample;
    }

    flush4096() {
        while (this.outLen >= 4096) {
            this.port.postMessage(this.out.slice(0, 4096));
            this.out.copyWithin(0, 4096, this.outLen);
            this.outLen -= 4096;
        }
    }

    resample(inCh) {
        if (this.inputLen + inCh.length > this.input.length) {
            const bigger = new Float32Array(Math.max(this.input.length * 2, this.inputLen + inCh.length));
            bigger.set(this.input.subarray(0, this.inputLen));
            this.input = bigger;
        }
        this.input.set(inCh, this.inputLen);
        this.inputLen += inCh.length;

        const {taps, half, table, input, PHASES} = this;
        // An output sample needs `half` microphone samples on each side (one more when it lies between two).
        while (true) {
            const centre = Math.floor(this.pos);
            if (centre + half + 1 >= this.inputLen) break;
            const exact = (this.pos - centre) * PHASES;
            const p = Math.floor(exact), mix = exact - p;
            const a = p * taps, b = a + taps, start = centre - half;
            let y = 0;
            if (mix === 0) {
                for (let k = 0; k < taps; k++) y += input[start + k] * table[a + k];
            } else {
                for (let k = 0; k < taps; k++) y += input[start + k] * (table[a + k] + mix * (table[b + k] - table[a + k]));
            }
            this.pushOut(y);
            this.pos += this.step;
        }

        // Drop the microphone samples no later output can need.
        const keepFrom = Math.floor(this.pos) - half;
        if (keepFrom > 0) {
            input.copyWithin(0, keepFrom, this.inputLen);
            this.inputLen -= keepFrom;
            this.pos -= keepFrom;
        }
    }

    process(inputs) {
        const input = inputs[0];
        if (!input || !input[0]) return true;
        const inCh = input[0];
        const fs = sampleRate;

        if (fs === this.TARGET) {
            for (let i = 0; i < inCh.length; i++) this.pushOut(inCh[i]);
        } else {
            if (this.rate !== fs) this.build(fs);
            this.resample(inCh);
        }

        this.flush4096();
        return true;
    }
}

registerProcessor("resampler-processor", ResamplerProcessor);
