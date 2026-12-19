"""Check of opening_end (qari_voice.py) on real mp3quran files: the voice that opens a file is skipped only when it
is not the reciter. Downloads 70 s of three files into tools/.cache/opening (a few MB).
- Abdullah Al-Juhani, surahs 36 and 50: open with about 6 s of another voice (0.07 and 0.12 against his voiceprint,
  0.70 from 6 s on, measured December 2026): the cut must be at 3 to 9 s.
- Al-Minshawi (r4), surah 36: he reads the opening himself (0.77): nothing is cut.
Usage: python check_opening.py"""
import subprocess

from qari_voice import CACHE, MP3QURAN_URL, SR, load, opening_end

CASES = [("abdullah-juhani/r1", "036", (3, 9)), ("abdullah-juhani/r1", "050", (3, 9)), ("muhammad-minshawi/r4", "036", (0, 0))]
d = CACHE / "opening"
d.mkdir(parents=True, exist_ok=True)
failed = 0
for code, surah, (lo, hi) in CASES:
    f = d / f"{code.replace('/', '_')}_{surah}.mp3"
    if not f.exists():
        subprocess.run(["ffmpeg", "-v", "fatal", "-y", "-t", "70", "-i", MP3QURAN_URL.format(code, surah), "-map", "0:a:0", "-c", "copy", str(f)], check=True)
    cut = opening_end(load(f)) / SR
    ok = lo <= cut <= hi
    failed += not ok
    print(f"{'ok  ' if ok else 'FAIL'} {code} surah {surah}: skips {cut:.0f} s (expected {lo} to {hi})")
raise SystemExit(1 if failed else 0)
