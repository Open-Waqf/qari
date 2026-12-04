"""Measure the loudspeaker->phone-mic frequency response and the phone's mic noise from rig recordings.
Usage: python rig/measure_phone_path.py <dir with playlist.json, play/*.wav and phone/near/*.wav>
Writes tools/phone_path.json (no audio is stored, only two curves)."""
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from qari_voice import SR, TOOLS, load

root = Path(sys.argv[1])
N = 512


def spectrum(a):
    fr = np.lib.stride_tricks.sliding_window_view(a, N)[::N // 2] * np.hanning(N)
    return np.sqrt((np.abs(np.fft.rfft(fr, axis=1)) ** 2).mean(0))


ratios, noises = [], []
for c in json.load(open(root / "playlist.json")):
    phone, clean = load(root / "phone/near" / (c["id"] + ".wav")), load(root / "play" / (c["id"] + ".wav"))
    noises.append(spectrum(phone[int(0.1 * SR):int(0.6 * SR)]))          # before playback starts
    r = spectrum(phone[int(1.5 * SR):int(10.5 * SR)]) / (spectrum(clean) + 1e-9)
    ratios.append(r / np.median(r[10:120]))
smooth = lambda v: np.convolve(v, np.ones(5) / 5, mode="same")
gain, noise = smooth(np.median(ratios, 0)), smooth(np.median(noises, 0))
out = {"note": "Measured with one phone (moto g75) 30 cm from laptop speakers, raw mic. Curves only, no audio.",
       "freq_hz": [round(float(f), 2) for f in np.fft.rfftfreq(N, 1 / SR)],
       "gain": [round(float(g), 5) for g in gain],
       "noise_gain": [round(float(g / noise.max()), 5) for g in noise],
       "snr_db_range": [10, 22]}
json.dump(out, open(TOOLS / "phone_path.json", "w"))
print("wrote", TOOLS / "phone_path.json")
