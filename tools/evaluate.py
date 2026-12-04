"""Score the shipped voiceprints on the real phone recordings in app/tests/fixtures, the same way the app decides:
four 4 s chunks (2 s apart) of a 10 s listen -> mean embedding -> best reciter if score >= threshold.
'Removed reciter' = the true reciter is taken out of the list first; the right answer is then no name.
Usage: python evaluate.py"""
import base64
import json

import numpy as np

from qari_voice import FIXTURES, SR, VOICEPRINTS_PATH, VoiceModel, load, unit_mean

vp = json.load(open(VOICEPRINTS_PATH, encoding="utf-8"))
V = np.frombuffer(base64.b64decode(vp["data"]), dtype="<f4").reshape(-1, vp["dim"])
owner = np.array([p["r"] for p in vp["prints"]])
ids = [r["id"] for r in vp["reciters"]]
T = vp["threshold"]
model = VoiceModel()


def decide(e, drop=None):
    s = V @ e
    best = sorted(((s[owner == i].max(), ids[i]) for i in range(len(ids)) if ids[i] != drop), reverse=True)
    return best[0][1], float(best[0][0])


rows = {}
for c in json.load(open(FIXTURES / "phone/manifest.json"))["clips"]:
    a = load(FIXTURES / c["file"])
    e = unit_mean([model.embed(a[s:s + 4 * SR]) for s in range(0, len(a) - 4 * SR + 1, 2 * SR)])
    name, score = decide(e)
    _, score_without = decide(e, drop=c["reciter"])
    rows.setdefault(c["position"], []).append((c, name, score, score_without))
print(f"{len(ids)} reciters, {len(V)} voiceprints, threshold {T}")
for pos, rr in rows.items():
    n = len(rr)
    right = sum(name == c["reciter"] and s >= T for c, name, s, _ in rr)
    wrong = sum(name != c["reciter"] and s >= T for c, name, s, _ in rr)
    top1 = sum(name == c["reciter"] for c, name, s, _ in rr)
    removed = sum(sw >= T for *_, sw in rr)
    print(f"{pos:5s}: named right {right}/{n} | named wrong {wrong}/{n} | not sure {n - right - wrong}/{n} | "
          f"right reciter ranked first {top1}/{n} | removed reciter still named {removed}/{n}")
    for c, name, s, _ in rr:
        if not (name == c["reciter"] and s >= T):
            print(f"       not named: {c['file']}  best={name} {s:.2f}")
