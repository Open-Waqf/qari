"""Build the app test fixtures.
1) Real phone recordings (from the recording rig) -> app/tests/fixtures/phone/<position>/<clip>.wav (16 kHz, 10 s)
2) golden.json: a short piece of one recording with the exact features and embedding the Python
   reference computes, so the TypeScript code can be checked against it.
Usage: python make_fixtures.py <rig dir with playlist.json and phone/<position>/*.wav>"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

from qari_voice import FIXTURES, SR, VoiceModel, clip_name, fbank, load, reciters

rig = Path(sys.argv[1])
by_dir = {}
for r in reciters():
    for s in r["sources"]:
        by_dir[clip_name(s)] = s.get("test_is", r["id"])  # the rig clips are cut from the test part
manifest = []
for pos in sorted(p.name for p in (rig / "phone").iterdir() if p.is_dir()):
    out = FIXTURES / "phone" / pos
    out.mkdir(parents=True, exist_ok=True)
    for c in json.load(open(rig / "playlist.json")):
        src = rig / "phone" / pos / (c["id"] + ".wav")
        name = c["id"].split("__", 1)[1]
        # playback starts about 0.7 s into each recording: keep seconds 1.2 to 11.2
        subprocess.run(["ffmpeg", "-v", "fatal", "-y", "-ss", "1.2", "-t", "10", "-i", str(src), "-ac", "1", "-af",
                        "aresample=resampler=soxr", "-ar", str(SR), "-c:a", "pcm_s16le", str(out / f"{name}.wav")], check=True)
        manifest.append({"file": f"phone/{pos}/{name}.wav", "position": pos, "reciter": by_dir[name]})
json.dump({"note": "Recitation excerpts recorded by a phone microphone from a loudspeaker. Test audio only; "
                   "none of it was used to make voiceprints. The recitations belong to their reciters.",
           "clips": manifest}, open(FIXTURES / "phone/manifest.json", "w"), indent=1)
first = FIXTURES / manifest[0]["file"]
x = load(first)[SR:SR * 5]                                   # seconds 1 to 5 of the first clip
f = fbank(x)
json.dump({"file": manifest[0]["file"], "start_s": 1, "seconds": 4, "frames": int(f.shape[0]),
           "fbank_first_frames": np.round(f[:20], 4).tolist(), "fbank_last_frame": np.round(f[-1], 4).tolist(),
           "embedding": np.round(VoiceModel().embed(x), 5).tolist()}, open(FIXTURES / "golden.json", "w"))
print(len(manifest), "clips,", "golden from", manifest[0]["file"])
