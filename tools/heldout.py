"""The gate for adding reciters: scores voiceprints on audio that never made a voiceprint (the test part of
every source), clean and through the simulated phone path, the same way the app decides.

A listen is 10 s: four 4 s chunks 2 s apart -> mean embedding -> a name if the best reciter scores >= threshold
and is at least `lead` ahead of the second; else a "maybe" for a near miss far ahead; else no name.
'Removed' = the true reciter is taken out of the list first; the right answer is then no name.

Usage: python heldout.py                 the shipped voiceprints
       python heldout.py --only a,b      also print every listen of these reciter ids
Chunk embeddings are kept in tools/.cache/heldout (delete the folder after changing the model or the test audio)."""
import base64
import json
import sys

import numpy as np

from qari_voice import (CACHE, SR, VOICEPRINTS_PATH, PhonePath, VoiceModel, clip_name, reciters, source_files,
                        source_segments, unit_mean)

UNSURE_FLOOR, MAYBE_LEAD = 0.5, 0.1  # as in app/src/voice/voiceprints.ts
RMS_MIN = 0.005                      # a quieter listen is skipped (the app would say it hears no recitation)

vp = json.load(open(VOICEPRINTS_PATH, encoding="utf-8"))
V = np.frombuffer(base64.b64decode(vp["data"]), dtype="<f4").reshape(-1, vp["dim"])
owner = np.array([p["r"] for p in vp["prints"]])
ids = [r["id"] for r in vp["reciters"]]
T, LEAD = vp["threshold"], vp.get("lead", 0.05)
only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else []
model, cache = None, CACHE / "heldout"
cache.mkdir(exist_ok=True)


def chunk_embeddings(source, is_phone):
    """One embedding per 4 s chunk, a chunk every 2 s; NaN rows mark chunks that are too quiet and the ends of surahs."""
    global model
    f = cache / f"{clip_name(source)}__{'phone' if is_phone else 'clean'}.npy"
    if f.exists():
        return np.load(f)
    model = model or VoiceModel()
    quiet = np.full(vp["dim"], np.nan, "f4")
    phone, rows = PhonePath(seed=1), []
    for a in source_segments(source, "test"):
        if is_phone:
            a = phone.apply(a)
        for s in range(0, len(a) - 4 * SR + 1, 2 * SR):
            c = a[s:s + 4 * SR]
            rows.append(model.embed(c) if np.sqrt(np.mean(c ** 2)) >= RMS_MIN else quiet)
        rows.append(quiet)  # no listen runs over two surahs or files
    e = np.stack(rows).astype("f4") if rows else np.zeros((0, vp["dim"]), "f4")
    np.save(f, e)
    return e


def decide(e, drop=None):
    s = V @ e
    best = sorted(((s[owner == i].max(), ids[i]) for i in range(len(ids)) if ids[i] != drop), reverse=True)
    score, ahead = float(best[0][0]), float(best[0][0] - best[1][0])
    named = score >= T and ahead >= LEAD
    return best[0][1], score, named, (not named and score >= UNSURE_FLOOR and ahead >= MAYBE_LEAD)


listens = []  # (reciter id, source, phone?, best id, score, named, maybe, named without the true reciter, maybe without, slow style?)
for r in reciters():
    if r["id"] not in ids:
        continue
    for s in r["sources"]:
        if not source_files(s, "test"):
            raise SystemExit(f"no test audio for {s}; run fetch_audio.py")
        who = s.get("test_is", r["id"])  # a folder whose test part is really another reciter
        for is_phone in (False, True):
            emb = chunk_embeddings(s, is_phone)
            for s0 in range(0, len(emb) - 3, 5):  # a listen every 10 s
                four = emb[s0:s0 + 4]
                if np.isnan(four).any():
                    continue
                e = unit_mean(four)
                name, score, named, maybe = decide(e)
                _, _, named_wo, maybe_wo = decide(e, drop=who)
                listens.append((who, clip_name(s), is_phone, name, score, named, maybe, named_wo, maybe_wo,
                                "Mujawwad" in clip_name(s) or s.get("style") == "mujawwad"))
        print(".", end="", flush=True)
print(f"\n{len(ids)} reciters, {len(V)} voiceprints, threshold {T}, lead {LEAD}")


def pct(n, d):
    return f"{100 * n / d:5.1f}%" if d else "    -"


def summary(title, rows):
    n = len(rows)
    right = sum(x[5] and x[3] == x[0] for x in rows)
    wrong = sum(x[5] and x[3] != x[0] for x in rows)
    print(f"{title:34s} n={n:4d} | named right {pct(right, n)} wrong {pct(wrong, n)} | maybe right "
          f"{pct(sum(x[6] and x[3] == x[0] for x in rows), n)} wrong {pct(sum(x[6] and x[3] != x[0] for x in rows), n)} | "
          f"removed: named {pct(sum(x[7] for x in rows), n)} maybe {pct(sum(x[8] for x in rows), n)}")


slow = lambda x: x[9]
for label, ph in (("clean", False), ("phone path", True)):
    summary(f"{label}, normal pace", [x for x in listens if x[2] == ph and not slow(x)])
    summary(f"{label}, Mujawwad", [x for x in listens if x[2] == ph and slow(x)])

print("\nper reciter, phone path (right / wrong / maybe right / maybe wrong / listens), weakest first:")
per = {}
for x in listens:
    if x[2]:
        p = per.setdefault(x[0], [0, 0, 0, 0, 0])
        p[0] += x[5] and x[3] == x[0]
        p[1] += x[5] and x[3] != x[0]
        p[2] += x[6] and x[3] == x[0]
        p[3] += x[6] and x[3] != x[0]
        p[4] += 1
for rid, p in sorted(per.items(), key=lambda kv: kv[1][0] / max(1, kv[1][4])):
    print(f"  {rid:28s} {p[0]:3d} / {p[1]} / {p[2]} / {p[3]} / {p[4]}")

wrong = {}
for x in listens:
    if x[5] and x[3] != x[0]:
        wrong[(x[0], x[3])] = wrong.get((x[0], x[3]), 0) + 1
if wrong:
    print("\nwrong names (true reciter -> named as):")
    for (a, b), n in sorted(wrong.items(), key=lambda kv: -kv[1]):
        print(f"  {n:3d}  {a} -> {b}")
for x in listens:
    if x[0] in only:
        print(f"  {x[0]} {x[1]} {'phone' if x[2] else 'clean'}: best {x[3]} {x[4]:.2f} named={x[5]} maybe={x[6]}")
