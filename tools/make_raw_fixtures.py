"""Raw microphone fixtures: rig recordings kept at the microphone's own rate (48 kHz), not converted to 16 kHz.
The app test passes them through the app's own converter (app/public/processors/resampler-processor.js), the
step the 16 kHz fixtures of make_fixtures.py skip.
Usage: python make_raw_fixtures.py <rig dir> <position> <clip id> [<clip id> ...]
Writes app/tests/fixtures/phone-raw/<clip>.wav (10.3 s, 16 bit) and manifest.json."""
import json
import subprocess
import sys
from pathlib import Path

from qari_voice import FIXTURES

rig, pos, wanted = Path(sys.argv[1]), sys.argv[2], sys.argv[3:]
out = FIXTURES / "phone-raw"
out.mkdir(parents=True, exist_ok=True)
label = {c["id"]: c["label"] for c in json.load(open(rig / "playlist.json"))}
manifest = []
for cid in wanted:
    name = cid.split("__", 1)[1]
    # playback starts about 0.7 s into each recording: keep from second 1.2, a little over one 10 s listen
    subprocess.run(["ffmpeg", "-v", "fatal", "-y", "-ss", "1.2", "-t", "10.3", "-i", str(rig / "phone" / pos / (cid + ".wav")),
                    "-ac", "1", "-c:a", "pcm_s16le", str(out / f"{name}.wav")], check=True)
    manifest.append({"file": f"phone-raw/{name}.wav", "position": pos, "reciter": label[cid]})
json.dump({"note": "Recitation excerpts recorded by a phone microphone from a loudspeaker, at the microphone's own rate. "
                   "Test audio only; none of it was used to make voiceprints. The recitations belong to their reciters.",
           "clips": manifest}, open(out / "manifest.json", "w"), indent=1)
print(len(manifest), "raw clips")
