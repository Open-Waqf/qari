"""Make app/public/models/voiceprints.json from tools/reciters.json.

For every source of every reciter: one voiceprint from the clean audio and one from the same audio
passed through the simulated phone path. To add a reciter: add an entry to reciters.json, run
fetch_audio.py, run this, run evaluate.py and the app tests. No model training is involved.
Usage: python enroll.py"""
import base64
import json
import zlib

import numpy as np

from qari_voice import (PhonePath, VOICEPRINTS_PATH, VoiceModel, reciters, source_files, source_name,
                        source_segments, spaced_chunks, unit_mean)

THRESHOLD = 0.60          # fixed on clean audio of reciters outside the list; see README "How the numbers were measured"
LEAD = 0.05               # the best must be this far ahead of the second (measured December 2026, see README)
CHUNK_S, PER_FILE, PER_SOURCE = 3.0, 12, 90

model = VoiceModel()
rs = reciters()
prints, vectors = [], []
for i, r in enumerate(rs):
    for s in r["sources"]:
        files = source_files(s, "enrol")
        if not files:
            raise SystemExit(f"no enrolment audio for {source_name(s)}; run fetch_audio.py")
        # manhuw: 12 chunks from each file; everyayah: 30 from its one stretch; mp3quran: 30 from each surah
        per = PER_FILE if "manhuw" in s else 30
        chunks = [c for a in source_segments(s, "enrol") for c in spaced_chunks(a, CHUNK_S, per)]
        chunks = chunks[:PER_SOURCE]
        # Each source has its own fixed microphone noise, so adding or moving a reciter never changes the others.
        phone = PhonePath(seed=zlib.crc32(source_name(s).encode()))
        for is_phone in (False, True):
            vectors.append(unit_mean([model.embed(phone.apply(c) if is_phone else c) for c in chunks]))
            prints.append({"r": i, "src": source_name(s), "phone": is_phone})
        print(f"{r['id']:26s} {source_name(s):52s} {len(chunks)} chunks", flush=True)
data = np.stack(vectors).astype("<f4")
out = {"version": 1, "model": "wespeaker-voxceleb-resnet34-LM", "dim": int(data.shape[1]), "threshold": THRESHOLD, "lead": LEAD,
       "reciters": [{"id": r["id"], "en": r["en"], "ar": r["ar"], **({"page": r["page"]} if "page" in r else {})} for r in rs], "prints": prints,
       "data": base64.b64encode(data.tobytes()).decode()}
json.dump(out, open(VOICEPRINTS_PATH, "w", encoding="utf-8"), ensure_ascii=False)
print(f"wrote {VOICEPRINTS_PATH}: {len(rs)} reciters, {len(prints)} voiceprints")
