"""Make app/public/models/voiceprints.json from tools/reciters.json.

For every source of every reciter: one voiceprint from the clean audio and one from the same audio
passed through the simulated phone path. To add a reciter: add an entry to reciters.json, run
fetch_audio.py, run this, run heldout.py, evaluate.py and the app tests. No model training is involved.
A reciter's optional "limit" (the score he needs to be named, when higher than the list's) is copied as it is.
A source can carry its own "limit" too: it then counts for the voiceprints of that source instead of the reciter's.

Voiceprints already in the file are kept as they are, number for number: adding a reciter never changes the
others. Run with --all after changing the recipe (chunks, surahs, phone path) or the model, or with
--remake mp3quran (or everyayah, manhuw) to make again only the sources of that kind.
Usage: python enroll.py [--all | --remake mp3quran]"""
import base64
import json
import sys

import numpy as np

from qari_voice import VOICEPRINTS_PATH, enrol_vectors, reciters, source_files, source_name

THRESHOLD = 0.60          # fixed on clean audio of reciters outside the list; see README "How the numbers were measured"
LEAD = 0.05               # the best must be this far ahead of the second (measured December 2026, see README)
MODEL = "wespeaker-voxceleb-resnet34-LM"

remake = sys.argv[sys.argv.index("--remake") + 1] if "--remake" in sys.argv else None
shipped = {}
if "--all" not in sys.argv and VOICEPRINTS_PATH.exists():
    old = json.load(open(VOICEPRINTS_PATH, encoding="utf-8"))
    if old["model"] == MODEL:
        rows = np.frombuffer(base64.b64decode(old["data"]), dtype="<f4").reshape(-1, old["dim"])
        shipped = {(p["src"], p["phone"]): rows[i] for i, p in enumerate(old["prints"]) if not (remake and p["src"].startswith(remake + ":"))}

rs = reciters()
prints, vectors, kept, made = [], [], 0, 0
for i, r in enumerate(rs):
    for s in r["sources"]:
        name = source_name(s)
        if (name, False) in shipped and (name, True) in shipped:
            pair, kept = [shipped[(name, False)], shipped[(name, True)]], kept + 1
        else:
            if not source_files(s, "enrol"):
                raise SystemExit(f"no enrolment audio for {name}; run fetch_audio.py")
            (pair, chunks), made = enrol_vectors(s), made + 1
            print(f"{r['id']:26s} {name:52s} {chunks} chunks", flush=True)
        for is_phone in (False, True):
            vectors.append(pair[int(is_phone)])
            prints.append({"r": i, "src": name, "phone": is_phone, **({"limit": s["limit"]} if "limit" in s else {})})
data = np.stack(vectors).astype("<f4")
out = {"version": 1, "model": MODEL, "dim": int(data.shape[1]), "threshold": THRESHOLD, "lead": LEAD,
       "reciters": [{"id": r["id"], "en": r["en"], "ar": r["ar"], **{k: r[k] for k in ("page", "limit") if k in r}} for r in rs], "prints": prints,
       "data": base64.b64encode(data.tobytes()).decode()}
json.dump(out, open(VOICEPRINTS_PATH, "w", encoding="utf-8"), ensure_ascii=False)
print(f"wrote {VOICEPRINTS_PATH}: {len(rs)} reciters, {len(prints)} voiceprints ({kept} sources kept as shipped, {made} made)")
