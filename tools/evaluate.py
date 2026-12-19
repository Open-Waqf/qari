"""Score the shipped voiceprints on the real phone recordings in app/tests/fixtures, the same way the app decides:
four 4 s chunks (2 s apart) of a 10 s listen -> mean embedding -> best reciter if score >= threshold
and at least `lead` ahead of the second reciter.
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
LEAD = vp.get("lead", 0.05)  # same default as app/src/voice/voiceprints.ts
UNSURE_FLOOR, MAYBE_LEAD = 0.5, 0.1  # as in app/src/voice/voiceprints.ts: a near miss this far ahead is shown as "maybe"
EARLY_SCORE, EARLY_LEAD = 0.70, 0.15  # as in app/src/voice/listen-session.ts: a name before the 10 s are over
model = VoiceModel()


def decide(e, drop=None):
    """Best reciter and its score; the score counts as -1 (no name) when the second is closer than LEAD."""
    s = V @ e
    best = sorted(((s[owner == i].max(), ids[i]) for i in range(len(ids)) if ids[i] != drop), reverse=True)
    score, ahead = float(best[0][0]), float(best[0][0] - best[1][0])
    named = score >= T and ahead >= LEAD
    return best[0][1], score if ahead >= LEAD else -1.0, (not named and score >= UNSURE_FLOOR and ahead >= MAYBE_LEAD)


def early(chunks, truth):
    """Seconds heard when the app answers early (after the 1st, 2nd or 3rd chunk), and whether the name is right."""
    for k in (1, 2, 3):
        s = V @ unit_mean(chunks[:k])
        per = np.array([s[owner == i].max() for i in range(len(ids))])
        first, second = np.sort(per)[::-1][:2]
        if first >= max(T, EARLY_SCORE) and first - second >= EARLY_LEAD:
            return 2 + 2 * k, ids[int(per.argmax())] == truth
    return 10, None


rows = {}
waits, early_right, early_wrong = [], 0, 0
for c in json.load(open(FIXTURES / "phone/manifest.json"))["clips"]:
    a = load(FIXTURES / c["file"])
    chunks = [model.embed(a[s:s + 4 * SR]) for s in range(0, len(a) - 4 * SR + 1, 2 * SR)][:4]
    e = unit_mean(chunks)
    secs, ok = early(chunks, c["reciter"])
    waits.append(secs)
    early_right += ok is True
    early_wrong += ok is False
    name, score, maybe = decide(e)
    _, score_without, maybe_without = decide(e, drop=c["reciter"])
    rows.setdefault(c["position"], []).append((c, name, score, score_without, maybe, maybe_without))
print(f"{len(ids)} reciters, {len(V)} voiceprints, threshold {T}, lead {LEAD}")
for pos, rr in rows.items():
    n = len(rr)
    right = sum(name == c["reciter"] and s >= T for c, name, s, *_ in rr)
    wrong = sum(name != c["reciter"] and s >= T for c, name, s, *_ in rr)
    top1 = sum(name == c["reciter"] for c, name, *_ in rr)
    removed = sum(r[3] >= T for r in rr)
    maybe_right = sum(r[4] and r[1] == r[0]["reciter"] for r in rr)
    maybe_wrong = sum(r[4] and r[1] != r[0]["reciter"] for r in rr)
    print(f"{pos:5s}: named right {right}/{n} | named wrong {wrong}/{n} | not sure {n - right - wrong}/{n} | "
          f"right reciter ranked first {top1}/{n} | removed reciter still named {removed}/{n} | "
          f"maybe right {maybe_right} wrong {maybe_wrong}, removed reciter gets a maybe {sum(r[5] for r in rr)}/{n}")
    for c, name, s, *_ in rr:
        if not (name == c["reciter"] and s >= T):
            print(f"       not named: {c['file']}  best={name} {s:.2f}")
print(f"early answers (score >= {EARLY_SCORE}, lead >= {EARLY_LEAD}): right {early_right}/{len(waits)}, wrong {early_wrong}, "
      f"mean wait {np.mean(waits):.1f} s instead of 10")
