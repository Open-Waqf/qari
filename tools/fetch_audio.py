"""Download the public audio used to make voiceprints into tools/.cache (never committed).
- manhuw: git clone of github.com/musa11971/manhuw (GPL-3.0)
- everyayah: per-ayah mp3 files from everyayah.com, surah 36 (enrol) and surah 18:1-10 (test only)
- mp3quran: the first minutes of surahs 36, 50, 67 (enrol) and 18, 19, 55 (test only) from mp3quran.net
- quranicaudio: the same surahs from quranicaudio.com
Usage: python fetch_audio.py"""
import subprocess
import urllib.request

from qari_voice import (CACHE, ENROL_SURAH, MP3QURAN_SECONDS, MP3QURAN_SURAHS, SURAH_SITES, TEST_SURAH, reciters,
                        surah_dir, surah_site)


# A file sampled below 16 kHz holds no sound up to 8 kHz. Measured December 2026: an 11 kHz file of a reciter
# already in the list was named in 0 of 20 listens, four files at 22 kHz or more in 78 of 80.
MIN_SOURCE_RATE = 16000


def fetch_surahs(source):
    """Keeps only the start of each surah file (a little more than is used), without re-encoding.
    Returns the lowest sample rate of the six files; raises CalledProcessError when a file cannot be fetched."""
    site = surah_site(source)
    d = surah_dir(source)
    d.mkdir(parents=True, exist_ok=True)
    lowest = 10 ** 9
    for surah, part in [(n, part) for part in ("enrol", "test") for n in MP3QURAN_SURAHS[part]]:
        f = d / f"{surah}.mp3"
        if not f.exists():
            tmp = f.with_suffix(".part.mp3")
            try:
                subprocess.run(["ffmpeg", "-v", "fatal", "-y", "-t", str(MP3QURAN_SECONDS[part] + 20), "-i",
                                SURAH_SITES[site].format(source[site], surah), "-map", "0:a:0", "-c", "copy", str(tmp)], check=True)
                tmp.rename(f)
            finally:
                tmp.unlink(missing_ok=True)
        lowest = min(lowest, int(subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=sample_rate", "-of", "csv=p=0", str(f)],
            capture_output=True, text=True, check=True).stdout.strip()))
    return lowest


def main():
    CACHE.mkdir(exist_ok=True)
    if not (CACHE / "manhuw").exists():
        subprocess.run(["git", "clone", "--depth", "1", "https://github.com/musa11971/manhuw.git", str(CACHE / "manhuw")], check=True)
    wanted = [f"{ENROL_SURAH}{a:03d}" for a in range(1, 16)] + [f"{TEST_SURAH}{a:03d}" for a in range(1, 11)]
    for r in reciters():
        for s in r["sources"]:
            if surah_site(s):
                name = s[surah_site(s)]
                rate = fetch_surahs(s)
                if rate < MIN_SOURCE_RATE:
                    raise SystemExit(f"{name} is sampled at {rate} Hz: nothing above {rate // 2} Hz, too narrow "
                                     f"for the voice model (it needs sound up to 8 kHz). Use another recording.")
                print("ok", name)
            if "everyayah" not in s:
                continue
            d = CACHE / "everyayah" / s["everyayah"]
            d.mkdir(parents=True, exist_ok=True)
            for a in wanted:
                f = d / f"{a}.mp3"
                if not f.exists():
                    urllib.request.urlretrieve(f"https://everyayah.com/data/{s['everyayah']}/{a}.mp3", f)
            print("ok", s["everyayah"], len(list(d.glob('*.mp3'))))


if __name__ == "__main__":
    main()
