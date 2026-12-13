"""Cut one 10 s test clip per reciter source for the recording rig.
Only test audio is used (audio that never made a voiceprint; see source_files in qari_voice.py).
Usage: python rig/make_playlist.py <workspace dir>
Writes <workspace>/play/*.wav and <workspace>/playlist.json. Run fetch_audio.py first."""
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from qari_voice import clip_name, reciters, source_files

work = Path(sys.argv[1])
out = work / "play"
out.mkdir(parents=True, exist_ok=True)
playlist = []
for r in reciters():
    for s in r["sources"]:
        files = source_files(s, "test")
        if not files:
            raise SystemExit(f"no test audio for {s}; run fetch_audio.py")
        name = clip_name(s)
        if "manhuw" in s:
            args, start = ["-i", str(files[0])], 12
        elif "mp3quran" in s:
            args, start = ["-i", str(files[0])], 40  # past the opening formulas
        else:
            lst = out / "_concat.txt"
            lst.write_text("".join(f"file '{p}'\n" for p in files))
            args, start = ["-f", "concat", "-safe", "0", "-i", str(lst)], 6
        dst = out / f"known__{name}.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *args, "-ss", str(start), "-t", "10", "-ac", "1", "-ar", "44100", str(dst)], check=True)
        playlist.append({"id": f"known__{name}", "label": r["id"], "file": str(dst)})
(out / "_concat.txt").unlink(missing_ok=True)
json.dump(playlist, open(work / "playlist.json", "w"), indent=1)
print(len(playlist), "clips")
