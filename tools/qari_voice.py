"""Shared code for the Qari Finder tools: audio loading, features, voice model, phone-path simulation.

The app (TypeScript) must compute the same features; see app/src/voice/fbank.ts and its parity test.
"""
import json
import subprocess
from pathlib import Path

import numpy as np

TOOLS = Path(__file__).resolve().parent
REPO = TOOLS.parent
CACHE = TOOLS / ".cache"                      # downloaded audio, never committed
MODEL_PATH = REPO / "app/public/models/voice.onnx"
VOICEPRINTS_PATH = REPO / "app/public/models/voiceprints.json"
FIXTURES = REPO / "app/tests/fixtures"
SR = 16000
ENROL_SURAH, TEST_SURAH = "036", "018"        # public per-ayah files: surah 36 enrols, surah 18 is only ever a test


def reciters():
    return json.load(open(TOOLS / "reciters.json", encoding="utf-8"))["reciters"]


def load(path_or_args):
    """Decode any audio file to mono float32 at 16 kHz (ffmpeg + soxr)."""
    args = path_or_args if isinstance(path_or_args, list) else ["-i", str(path_or_args)]
    r = subprocess.run(["ffmpeg", "-v", "fatal", *args, "-ac", "1", "-af", "aresample=resampler=soxr",
                        "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).copy()


def source_files(source, part):
    """Audio files of one source. part='enrol' or 'test' (test audio is never enrolled)."""
    if "manhuw" in source:
        files = sorted((CACHE / "manhuw/audio" / source["manhuw"]).glob("*.mp3"))
        return files[:-1] if part == "enrol" else files[-1:]
    surah = ENROL_SURAH if part == "enrol" else TEST_SURAH
    return sorted((CACHE / "everyayah" / source["everyayah"]).glob(f"{surah}*.mp3"))


def source_name(source):
    return "manhuw:" + source["manhuw"] if "manhuw" in source else "everyayah:" + source["everyayah"]


def fbank(x):
    """Kaldi fbank, 80 mel bins, 25 ms / 10 ms, Hamming, no dither, then mean subtraction (CMN)."""
    import kaldi_native_fbank as knf
    o = knf.FbankOptions()
    o.frame_opts.samp_freq = SR
    o.frame_opts.dither = 0.0
    o.frame_opts.window_type = "hamming"
    o.mel_opts.num_bins = 80
    o.energy_floor = 0.0
    f = knf.OnlineFbank(o)
    f.accept_waveform(SR, (x * 32768).tolist())
    f.input_finished()
    m = np.stack([f.get_frame(i) for i in range(f.num_frames_ready)]).astype(np.float32)
    return m - m.mean(0, keepdims=True)


class VoiceModel:
    def __init__(self, path=MODEL_PATH):
        import onnxruntime as ort
        so = ort.SessionOptions()
        so.intra_op_num_threads = 4
        so.log_severity_level = 3
        self.session = ort.InferenceSession(str(path), so, providers=["CPUExecutionProvider"])
        self.input = self.session.get_inputs()[0].name

    def embed(self, x):
        e = self.session.run(None, {self.input: fbank(x)[None]})[0][0]
        return e / np.linalg.norm(e)


def unit_mean(embeddings):
    c = np.mean(embeddings, axis=0)
    return c / np.linalg.norm(c)


def spaced_chunks(a, seconds, max_n, rms_min=0.005):
    """Up to max_n chunks spread evenly over the audio, skipping near-silent ones."""
    n = int(seconds * SR)
    starts = np.linspace(0, max(0, len(a) - n), num=min(max_n, max(1, len(a) // n))).astype(int)
    return [a[s:s + n] for s in starts if len(a[s:s + n]) == n and np.sqrt(np.mean(a[s:s + n] ** 2)) >= rms_min]


class PhonePath:
    """Imitates 'loudspeaker -> room -> phone microphone' so each reciter also gets a voiceprint that
    sounds like a phone heard it. Measured from real recordings by rig/measure_phone_path.py."""

    def __init__(self, path=TOOLS / "phone_path.json", seed=0):
        d = json.load(open(path))
        self.freqs = np.array(d["freq_hz"])
        self.gain = np.array(d["gain"])
        self.noise = np.array(d["noise_gain"])
        self.snr_db = d["snr_db_range"]
        self.rng = np.random.default_rng(seed)

    def apply(self, x):
        f = np.fft.rfftfreq(len(x), 1 / SR)
        y = np.fft.irfft(np.fft.rfft(x) * np.interp(f, self.freqs, self.gain), n=len(x))
        nz = np.fft.irfft(np.fft.rfft(self.rng.standard_normal(len(x))) * np.interp(f, self.freqs, self.noise), n=len(x))
        snr = self.rng.uniform(*self.snr_db)
        g = np.sqrt(np.mean(y ** 2)) / (np.sqrt(np.mean(nz ** 2)) * 10 ** (snr / 20) + 1e-12)
        return (y + g * nz).astype(np.float32)
