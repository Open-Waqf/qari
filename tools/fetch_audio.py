"""Download the public audio used to make voiceprints into tools/.cache (never committed).
- manhuw: git clone of github.com/musa11971/manhuw (GPL-3.0)
- everyayah: per-ayah mp3 files from everyayah.com, surah 36 (enrol) and surah 18:1-10 (test only)
Usage: python fetch_audio.py"""
import subprocess
import urllib.request

from qari_voice import CACHE, ENROL_SURAH, TEST_SURAH, reciters

CACHE.mkdir(exist_ok=True)
if not (CACHE / "manhuw").exists():
    subprocess.run(["git", "clone", "--depth", "1", "https://github.com/musa11971/manhuw.git", str(CACHE / "manhuw")], check=True)
wanted = [f"{ENROL_SURAH}{a:03d}" for a in range(1, 16)] + [f"{TEST_SURAH}{a:03d}" for a in range(1, 11)]
for r in reciters():
    for s in r["sources"]:
        if "everyayah" not in s:
            continue
        d = CACHE / "everyayah" / s["everyayah"]
        d.mkdir(parents=True, exist_ok=True)
        for a in wanted:
            f = d / f"{a}.mp3"
            if not f.exists():
                urllib.request.urlretrieve(f"https://everyayah.com/data/{s['everyayah']}/{a}.mp3", f)
        print("ok", s["everyayah"], len(list(d.glob('*.mp3'))))
