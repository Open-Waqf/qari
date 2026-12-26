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
ENROL_SURAH, TEST_SURAH = "036", "018"        # surah 36 enrols, surah 18 is only ever a test
# mp3quran.net has one file per surah: only the start of each is fetched and used. Three surahs enrol and three
# others test, because a voice can change from one surah to another (measured December 2026 on 10 reciters:
# a voiceprint from one surah named 460 of 600 listens of other surahs, from three surahs 573 of 600).
MP3QURAN_URL = "https://cdn.mp3quran.net/audio/{}/{}.mp3"
# quranicaudio.com is built the same way and gets the same recipe. Used when mp3quran.net has no usable recording.
QURANICAUDIO_URL = "https://download.quranicaudio.com/quran/{}/{}.mp3"
SURAH_SITES = {"mp3quran": MP3QURAN_URL, "quranicaudio": QURANICAUDIO_URL}
MP3QURAN_SURAHS = {"enrol": ["036", "050", "067"], "test": ["018", "019", "055"]}
MP3QURAN_SECONDS = {"enrol": 240, "test": 200}


def reciters():
    return json.load(open(TOOLS / "reciters.json", encoding="utf-8"))["reciters"]


def load(path_or_args):
    """Decode any audio file to mono float32 at 16 kHz (ffmpeg + soxr)."""
    args = path_or_args if isinstance(path_or_args, list) else ["-i", str(path_or_args)]
    r = subprocess.run(["ffmpeg", "-v", "fatal", *args, "-ac", "1", "-af", "aresample=resampler=soxr",
                        "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).copy()


def surah_site(source):
    """"mp3quran" or "quranicaudio" for a source with one file per surah, else None."""
    return next((k for k in SURAH_SITES if k in source), None)


def source_files(source, part):
    """Audio files of one source. part='enrol' or 'test' (test audio is never enrolled)."""
    if "manhuw" in source:
        files = sorted((CACHE / "manhuw/audio" / source["manhuw"]).glob("*.mp3"))
        return files[:-1] if part == "enrol" else files[-1:]
    if surah_site(source):
        return [f for f in (surah_dir(source) / f"{n}.mp3" for n in MP3QURAN_SURAHS[part]) if f.exists()]
    surah = ENROL_SURAH if part == "enrol" else TEST_SURAH
    return sorted((CACHE / "everyayah" / source["everyayah"]).glob(f"{surah}*.mp3"))


def surah_dir(source):
    """Cache folder of an mp3quran source such as "maher/r1" (reciter code / recording), or of a quranicaudio one."""
    site = surah_site(source)
    return CACHE / site / source[site].replace("/", "_")


def source_segments(source, part):
    """The audio of one part of a source, as the stretches that belong together: one per surah for mp3quran and quranicaudio,
    one per file for manhuw, a single one for everyayah (its per-ayah files follow each other)."""
    files = source_files(source, part)
    if surah_site(source):
        if len(files) != len(MP3QURAN_SURAHS[part]):
            raise SystemExit(f"audio missing for {source_name(source)}; run fetch_audio.py")
        return [load(["-t", str(MP3QURAN_SECONDS[part]), "-i", str(f)]) for f in files]
    if "manhuw" in source:
        return [load(f) for f in files]
    return [np.concatenate([load(f) for f in files])]


def clip_name(source):
    """A file-safe name for one source, used for rig clips and fixtures."""
    if "manhuw" in source:
        return "mh_" + source["manhuw"]
    if "mp3quran" in source:
        return "mq_" + source["mp3quran"].replace("/", "_")
    if "quranicaudio" in source:
        return "qa_" + source["quranicaudio"].replace("/", "_")
    return source["everyayah"].replace("/", "_")


def source_name(source):
    kind = next(k for k in ("manhuw", "everyayah", *SURAH_SITES) if k in source)
    return f"{kind}:{source[kind]}"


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


_model = None


def voice_model():
    """The voice model, loaded once per process."""
    global _model
    _model = _model or VoiceModel()
    return _model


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


# ---- the two embedding steps every tool shares: voiceprints (enrol part) and test listens (test part) ----
ENROL_CHUNK_S, ENROL_PER_FILE, ENROL_PER_SOURCE = 3.0, 12, 90
TEST_RMS_MIN = 0.005   # a quieter test chunk is skipped (the app would say it hears no recitation)


def _recipe():
    """Changes when the way voiceprints are made changes, so an old kept copy is never used by mistake."""
    import hashlib
    parts = [ENROL_CHUNK_S, ENROL_PER_FILE, ENROL_PER_SOURCE, MP3QURAN_SURAHS, MP3QURAN_SECONDS, ENROL_SURAH, OPENING,
             MODEL_PATH.stat().st_size, hashlib.sha256((TOOLS / "phone_path.json").read_bytes()).hexdigest()]
    return hashlib.sha256(json.dumps(parts).encode()).hexdigest()[:10]


# mp3quran files often open with a few seconds that are not the reciter: a basmalah read by someone else, a
# jingle. Measured December 2026 on the 477 enrolment files of the list: 219 open with 3 s that score about 0.0
# against the reciter's own voiceprint (about 0.75 from 12 s on); it lasts 3 s in most, up to 9 s in some. So the
# start of each file is compared with the same file from 30 s on (surely the reciter) and is skipped until the
# first 3 s piece that sounds like him. If he reads the basmalah himself, it is kept.
OPENING = {"reference_from_s": 30, "reference_pieces": 4, "search_s": 30, "same_voice": 0.4}


def opening_end(a):
    """Sample where the reciter's own voice starts in a, the start of an mp3quran file (0 when nothing is skipped).
    Nothing is skipped when the file is too short to have a reference, or when no piece of the opening matches."""
    piece, ref_from = int(ENROL_CHUNK_S * SR), OPENING["reference_from_s"] * SR
    starts = [ref_from + k * 2 * piece for k in range(OPENING["reference_pieces"])]
    if starts[-1] + piece > len(a):
        return 0
    model = voice_model()
    reference = unit_mean([model.embed(a[s:s + piece]) for s in starts])
    for s in range(0, OPENING["search_s"] * SR, piece):
        c = a[s:s + piece]
        if np.sqrt(np.mean(c ** 2)) >= 0.005 and model.embed(c) @ reference >= OPENING["same_voice"]:
            return s
    return 0


def enrol_vectors(source):
    """The two voiceprints of one source: [clean, phone twin], and how many chunks made them.
    Kept in tools/.cache/enrol/<recipe>/ so a second run costs nothing."""
    import zlib
    f = CACHE / "enrol" / _recipe() / (clip_name(source) + ".npz")
    if f.exists():
        z = np.load(f)
        return z["vectors"], int(z["chunks"])
    # manhuw: 12 chunks from each file; everyayah: 30 from its one stretch; mp3quran and quranicaudio: 30 from each surah
    per = ENROL_PER_FILE if "manhuw" in source else 30
    segments = source_segments(source, "enrol")
    if surah_site(source):
        segments = [a[opening_end(a):] for a in segments]
    chunks = [c for a in segments for c in spaced_chunks(a, ENROL_CHUNK_S, per)][:ENROL_PER_SOURCE]
    if not chunks:
        raise ValueError(f"no enrolment audio loud enough for {source_name(source)}")
    # Each source has its own fixed microphone noise, so adding or moving a reciter never changes the others.
    phone, model = PhonePath(seed=zlib.crc32(source_name(source).encode())), voice_model()
    vectors = np.stack([unit_mean([model.embed(phone.apply(c) if is_phone else c) for c in chunks])
                        for is_phone in (False, True)]).astype("<f4")
    f.parent.mkdir(parents=True, exist_ok=True)
    np.savez(f, vectors=vectors, chunks=len(chunks))
    return vectors, len(chunks)


def test_embeddings(source, is_phone):
    """Test part of a source: one embedding per 4 s chunk, a chunk every 2 s. NaN rows mark chunks that are too
    quiet and the ends of surahs or files. Kept in tools/.cache/heldout (delete the folder after changing the
    model or the test audio)."""
    f = CACHE / "heldout" / f"{clip_name(source)}__{'phone' if is_phone else 'clean'}.npy"
    if f.exists():
        return np.load(f)
    model, dim = voice_model(), 256
    quiet = np.full(dim, np.nan, "f4")
    phone, rows = PhonePath(seed=1), []
    for a in source_segments(source, "test"):
        if is_phone:
            a = phone.apply(a)
        for s in range(0, len(a) - 4 * SR + 1, 2 * SR):
            c = a[s:s + 4 * SR]
            rows.append(model.embed(c) if np.sqrt(np.mean(c ** 2)) >= TEST_RMS_MIN else quiet)
        rows.append(quiet)  # no listen runs over two surahs or files
    e = np.stack(rows).astype("f4") if rows else np.zeros((0, dim), "f4")
    f.parent.mkdir(parents=True, exist_ok=True)
    np.save(f, e)
    return e


def listens(embeddings):
    """The 10 s listens of a test part: four chunks in a row (their mean is what the app scores), one every 10 s."""
    return [unit_mean(embeddings[s:s + 4]) for s in range(0, len(embeddings) - 3, 5) if not np.isnan(embeddings[s:s + 4]).any()]
