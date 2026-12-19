"""Add many reciters at once from mp3quran.net, with automatic checks. Work files stay in tools/.cache/batch.

  python batch.py list    reads the mp3quran list: new reciters and extra recordings of listed ones that have the
                          six surahs of the recipe -> .cache/batch/candidates.json (names can be edited there)
  python batch.py fetch   downloads their audio (start of six surahs each); notes missing and narrow files
  python batch.py embed   makes their voiceprints and test listens (kept, so the next steps take seconds)
  python batch.py vet     decides who is kept and who is held back, and why -> .cache/batch/decisions.json
  python batch.py apply   writes the kept ones into reciters.json (new reciters with "limit": NEW_LIMIT); then run
                          enroll.py, heldout.py, evaluate.py

A candidate is held back when:
  - a file is missing or sampled under 16 kHz (the voice model needs sound up to 8 kHz);
  - its own test surahs do not sound like its voiceprint (OWN_MIN): the recording is not one steady voice;
  - a new reciter's voiceprint is as close to another reciter's as two recordings of one person (SAME_VOICE):
    a double entry or a wrong label;
  - with it in the list, a listen gets a wrong name, or listed reciters lose right names or right "maybe" names
    (the lead rule gives no name when two reciters are close).
"""
import base64
import html
import json
import re
import subprocess
import sys
import urllib.request
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

import numpy as np

from fetch_audio import MIN_SOURCE_RATE, fetch_mp3quran
from qari_voice import (CACHE, FIXTURES, MP3QURAN_SURAHS, SR, TOOLS, VOICEPRINTS_PATH, enrol_vectors, listens, load,
                        reciters, source_name, test_embeddings, unit_mean, voice_model)

WORK = CACHE / "batch"
API = "https://mp3quran.net/api/v3/reciters?language={}"
PAGES = "https://www.mp3quran.net/eng/reciters"
NEEDED = {str(int(n)) for part in MP3QURAN_SURAHS.values() for n in part}

# Measured December 2026 on the 56 listed reciters (clean voiceprints): two recordings of one reciter are 0.82
# alike (median; slow against normal pace can be as low as 0.42), two different reciters at most 0.75 (99.9% of
# pairs under 0.68). The one wrong label found so far (another reciter's surah in a folder) scored 0.96.
SAME_VOICE = 0.75
OWN_MIN = 0.5        # share of a candidate's own test listens that must score 0.60 or more against its own voiceprint
RIGHT_MIN = 0.5      # share of its phone-path test listens that must be named right once everybody is in the list
UNSURE_FLOOR, MAYBE_LEAD = 0.5, 0.1

# Readings other than Hafs go into the name, as the listed reciters already do: "Omar Al-Kazabri (Warsh)".
READINGS = [("Warsh", "Warsh", "ورش"), ("Qalon", "Qalun", "قالون"), ("قالون", "Qalun", "قالون"),
            ("AlDorai A'n Al-Kisa'ai", "Ad-Duri from Al-Kisai", "الدوري عن الكسائي"), ("Aldori A'n Abi Amr", "Ad-Duri", "الدوري"),
            ("Ibn Thakwan", "Ibn Dhakwan", "ابن ذكوان"), ("Albizi", "Al-Bazzi", "البزي"), ("Rowis and Rawh", "Ruways and Rawh", "رويس وروح"),
            ("Sho'bah", "Shubah", "شعبة"), ("Khalaf A'n Hamzah", "Khalaf from Hamzah", "خلف عن حمزة"), ("Assosi", "As-Susi", "السوسي"),
            ("Qunbol", "Qunbul", "قنبل"), ("Hesham", "Hisham", "هشام"), ("Abi Al-Hareth", "Abul-Harith", "أبو الحارث"),
            ("Ibn Jammaz", "Ibn Jammaz", "ابن جماز"), ("Yakoob", "Yaqub", "يعقوب")]


def read(name):
    return json.load(open(WORK / name, encoding="utf-8"))


def write(name, data):
    WORK.mkdir(parents=True, exist_ok=True)
    json.dump(data, open(WORK / name, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8")


def tidy(s):
    return re.sub(r"\s+", " ", s).strip()


def reading(moshaf_name):
    """(English, Arabic) label of a reading other than Hafs, or None."""
    if "Hafs" in moshaf_name:
        return None
    return next(((en, ar) for key, en, ar in READINGS if key in moshaf_name), (tidy(moshaf_name.split(" - ")[0]), ""))


# ---------------------------------------------------------------- list
def step_list():
    eng = json.loads(get(API.format("eng")))["reciters"]
    arabic = {r["id"]: tidy(r["name"]) for r in json.loads(get(API.format("ar")))["reciters"]}
    page_of = {}  # English name on the site -> page name, for the "Hear more" link
    for m in re.finditer(r'href="https://www.mp3quran.net/eng/([a-z0-9_-]+)"[^>]*class="card-reciter-name"[^>]*>(.*?)</a>', get(PAGES), re.S):
        page_of[tidy(html.unescape(re.sub(r"<[^>]+>", " ", m.group(2))))] = m.group(1)
    ours = reciters()
    by_page = {r["page"]: r for r in ours if "page" in r}
    used = {s["mp3quran"] for r in ours for s in r["sources"] if "mp3quran" in s}
    ids = {r["id"] for r in ours}
    out = []
    for r in sorted(eng, key=lambda r: tidy(r["name"])):
        page = page_of.get(tidy(r["name"]))
        full = [m for m in r["moshaf"] if NEEDED <= set(m["surah_list"].split(","))]
        listed = by_page.get(page)
        recordings = []
        for m in full:
            code = "/".join(m["server"].rstrip("/").split("/")[-2:])
            if code in used:
                continue
            source = {"mp3quran": code}
            if "Mojawwad" in m["name"]:
                source["style"] = "mujawwad"
            recordings.append({"source": source, "kind": tidy(m["name"])})
        if not recordings:
            continue
        if listed:
            out.append({"id": listed["id"], "new": False, "en": listed["en"], "ar": listed["ar"], "recordings": recordings})
            continue
        rid = recordings[0]["source"]["mp3quran"].split("/")[0].replace("-", "_")
        if rid in ids:
            raise SystemExit(f"{rid}: this id is already in reciters.json but its page does not match ({r['name']})")
        labels = [reading(x["kind"]) for x in recordings]
        label = None if None in labels else labels[0]   # only reciters with no Hafs recording carry the reading
        en, ar = tidy(r["name"]), arabic.get(r["id"], "")
        out.append({"id": rid, "new": True, "en": en + (f" ({label[0]})" if label else ""),
                    "ar": ar + (f" ({label[1]})" if label and label[1] else ""), **({"page": page} if page else {}),
                    "recordings": recordings})
    old = {c["id"]: c for c in read("candidates.json")} if (WORK / "candidates.json").exists() else {}
    for c in out:  # names edited by hand in an earlier run are kept
        if c["new"] and c["id"] in old:
            c["en"], c["ar"] = old[c["id"]]["en"], old[c["id"]]["ar"]
    write("candidates.json", out)
    new = [c for c in out if c["new"]]
    print(f"{len(new)} new reciters ({sum(len(c['recordings']) for c in new)} recordings), "
          f"{sum(len(c['recordings']) for c in out if not c['new'])} extra recordings for {sum(not c['new'] for c in out)} listed reciters")
    print(f"not usable: {sum(1 for r in eng if not any(NEEDED <= set(m['surah_list'].split(',')) for m in r['moshaf']))} "
          f"reciters of the site have no recording with all six surahs")


def all_recordings():
    return [(c, x) for c in read("candidates.json") for x in c["recordings"]]


# ---------------------------------------------------------------- fetch
def fetch_one(source):
    try:
        rate = fetch_mp3quran(source)
        return "ok" if rate >= MIN_SOURCE_RATE else f"narrow file ({rate} Hz)"
    except subprocess.CalledProcessError:
        return "audio missing"


def step_fetch():
    sources = [x["source"] for _, x in all_recordings()]
    status = read("status.json") if (WORK / "status.json").exists() else {}
    todo = [s for s in sources if status.get(s["mp3quran"]) != "ok"]
    with ThreadPoolExecutor(16) as pool:
        for i, (s, result) in enumerate(zip(todo, pool.map(fetch_one, todo)), 1):
            status[s["mp3quran"]] = result
            print(f"{i}/{len(todo)} {s['mp3quran']}: {result}", flush=True)
            if i % 10 == 0:
                write("status.json", status)
    write("status.json", status)
    bad = {k: v for k, v in status.items() if v != "ok"}
    print(f"{len(status) - len(bad)} recordings ready, {len(bad)} not usable: {bad}")


# ---------------------------------------------------------------- embed
def embed_one(source):
    import onnxruntime  # noqa: F401  (each worker loads its own model)
    try:
        _, chunks = enrol_vectors(source)
        for is_phone in (False, True):
            test_embeddings(source, is_phone)
        return source["mp3quran"], chunks
    except Exception as e:  # a broken file must not stop the other recordings
        return source["mp3quran"], f"failed: {e}"


def step_embed():
    status = read("status.json")
    sources = [x["source"] for _, x in all_recordings() if status.get(x["source"]["mp3quran"]) == "ok"]
    failed = {}
    with ProcessPoolExecutor(5) as pool:
        for i, (code, result) in enumerate(pool.map(embed_one, sources), 1):
            print(f"{i}/{len(sources)} {code}: {result}", flush=True)
            if isinstance(result, str):
                failed[code] = result
    if failed:
        write("status.json", {**read("status.json"), **failed})


# ---------------------------------------------------------------- vet
def decide(E, V, owner, threshold, lead):
    """The app's rule for listens E [n, dim] against voiceprints V [rows, dim] (owner = reciter number of each row).
    Returns the best row, the best row of the second reciter, and whether a name or a "maybe" is given."""
    S = E @ V.T
    n = np.arange(len(E))
    top = S.argmax(1)
    S[owner[None, :] == owner[top][:, None]] = -2
    second = S.argmax(1)
    score = np.einsum("ij,ij->i", E, V[top])
    ahead = score - S[n, second]
    named = (score >= threshold) & (ahead >= lead)
    return top, second, named, ~named & (score >= UNSURE_FLOOR) & (ahead >= MAYBE_LEAD)


def real_listens():
    """The real phone recordings of the app's tests, scored as evaluate.py does: (reciter id, embedding of the listen)."""
    clips = json.load(open(FIXTURES / "phone/manifest.json"))["clips"]
    f = WORK / "real.npy"
    if not f.exists() or len(np.load(f)) != len(clips):
        out = []
        for c in clips:
            a = load(FIXTURES / c["file"])
            out.append(unit_mean([voice_model().embed(a[s:s + 4 * SR]) for s in range(0, len(a) - 4 * SR + 1, 2 * SR)][:4]))
        np.save(f, np.stack(out))
    return [(c["reciter"], e) for c, e in zip(clips, np.load(f))]


def step_vet():
    vp = json.load(open(VOICEPRINTS_PATH, encoding="utf-8"))
    shipped = np.frombuffer(base64.b64decode(vp["data"]), dtype="<f4").reshape(-1, vp["dim"])
    threshold, lead = vp["threshold"], vp.get("lead", 0.05)
    status, held = read("status.json"), {}          # held: recording code -> reason
    cands = read("candidates.json")
    owner_of = {x["source"]["mp3quran"]: c for c in cands for x in c["recordings"]}
    source_of = {x["source"]["mp3quran"]: x["source"] for c in cands for x in c["recordings"]}
    number = {}                                     # reciter id -> number

    def num(rid):
        return number.setdefault(rid, len(number))

    # every voiceprint row: (vector, reciter number, recording code or None when it is already shipped)
    rows = [(shipped[k], num(vp["reciters"][p["r"]]["id"]), None) for k, p in enumerate(vp["prints"])]
    clean = {}                                      # reciter id -> its shipped clean voiceprints
    for k, p in enumerate(vp["prints"]):
        if not p["phone"]:
            clean.setdefault(vp["reciters"][p["r"]]["id"], []).append(shipped[k])
    # every test listen: (who, played recording code or None, phone?, slow?, real phone recording?) and its embedding
    meta, E = [], []

    def add_listens(who, code, source):
        slow = "Mujawwad" in source_name(source) or source.get("style") == "mujawwad"
        for is_phone in (False, True):
            for e in listens(test_embeddings(source, is_phone)):
                meta.append((num(who), code, is_phone, slow, False))
                E.append(e)

    for r in reciters():
        for s in r["sources"]:
            add_listens(s.get("test_is", r["id"]), None, s)
    for rid, e in real_listens():
        meta.append((num(rid), None, True, False, True))
        E.append(e)
    vec = {}
    for code, c in owner_of.items():
        if status.get(code) != "ok":
            held[code] = status.get(code, "not fetched")
            continue
        add_listens(c["id"], code, source_of[code])
        v, chunks = enrol_vectors(source_of[code])
        if chunks < 60:
            held[code] = f"too little sound to make a voiceprint ({chunks} of 90 chunks)"
            continue
        own = listens(test_embeddings(source_of[code], True))
        share = float(np.mean([max(e @ v[0], e @ v[1]) >= threshold for e in own])) if own else 0.0
        if share < OWN_MIN:
            held[code] = f"its own test surahs do not sound like its voiceprint ({share:.0%} of {len(own)} listens)"
            continue
        vec[code] = v
    # same voice: strongest pairs first. A new reciter that sounds like somebody else is held (double entry or
    # wrong label); so is an extra recording of a listed reciter that sounds more like another reciter.
    pairs = []
    for code, v in vec.items():
        rid = owner_of[code]["id"]
        pairs += [(max(float(v[0] @ w) for w in ws), code, other, None) for other, ws in clean.items() if other != rid]
        pairs += [(float(v[0] @ v2[0]), code, owner_of[c2]["id"], c2) for c2, v2 in vec.items() if c2 > code and owner_of[c2]["id"] != rid]
    nearest = {}
    for score, code, other, code2 in pairs:
        for a, b in ((code, other), (code2, owner_of[code]["id"])):
            if a and score > nearest.get(a, (0, ""))[0]:
                nearest[a] = (score, b)
    like_own = {code: max(float(v[0] @ w) for w in clean[owner_of[code]["id"]]) for code, v in vec.items() if not owner_of[code]["new"]}
    for score, code, other, code2 in sorted(pairs, reverse=True):
        if score < SAME_VOICE:
            break
        if code in held or (code2 and code2 in held):
            continue
        # which of the two goes: a new reciter before a listed one; of two new ones, the second
        loser, twin = (code, other) if owner_of[code]["new"] or not code2 else (code2, owner_of[code]["id"])
        if loser in like_own and like_own[loser] >= score:
            continue  # it sounds at least as much like its own reciter: two voices that are close, the gate decides
        held[loser] = f"same voice as {twin} ({score:.2f}): double entry or wrong label?"

    E = np.stack(E)
    who = np.array([m[0] for m in meta])
    slow = np.array([m[3] for m in meta])
    real = np.array([m[4] for m in meta])
    listed_listen = np.array([m[1] is None for m in meta])

    def run(codes):
        use = rows + [(v, num(owner_of[c]["id"]), c) for c in codes for v in vec[c]]
        V, own = np.stack([u[0] for u in use]), np.array([u[1] for u in use])
        src = [u[2] for u in use]
        played = np.array([m[1] is None or m[1] in codes for m in meta])
        top, second, named, maybe = decide(E, V, own, threshold, lead)
        right = own[top] == who     # 2 = the right name, 1 = the right name as a "maybe", 0 = neither
        return {"name": own[top], "named": named, "maybe": maybe, "top_src": [src[k] for k in top],
                "second_src": [src[k] for k in second], "played": played, "level": 2 * (named & right) + (maybe & right)}

    rid_of = {v: k for k, v in number.items()}
    base = run([])
    kept = [c for c in vec if c not in held]
    rounds = []
    while True:
        now = run(kept)
        blame = {}                  # candidate recording -> [wrong names given, right names taken, from whom]
        for k in np.where(now["played"] & now["named"] & (now["name"] != who) & ~slow)[0]:
            # a candidate voiceprint gave a wrong name to somebody else's listen, or a candidate's own listen
            # got a listed reciter's name
            culprit = now["top_src"][k] or meta[k][1]
            if culprit:
                b = blame.setdefault(culprit, [0, 0, {}])
                other = who[k] if now["top_src"][k] else now["name"][k]
                b[0], b[2][other] = b[0] + 1, b[2].get(other, 0) + 1
        for k in np.where(listed_listen & (now["level"] < base["level"]))[0]:
            culprit = now["top_src"][k] if now["name"][k] != who[k] else now["second_src"][k]
            if culprit:             # a listed reciter lost a right name (or a right "maybe"): a candidate is too close
                b = blame.setdefault(culprit, [0, 0, {}])
                b[1], b[2][who[k]] = b[1] + 1, b[2].get(who[k], 0) + 1
        bad = {c: b for c, b in blame.items() if b[0] > 0 or b[1] > LOST_OK}
        if not bad:
            break
        worst = max(bad, key=lambda c: (bad[c][0], bad[c][1]))
        victims = ", ".join(f"{rid_of[v]} {n}" for v, n in sorted(bad[worst][2].items(), key=lambda kv: -kv[1]))
        rounds.append((worst, bad[worst][0], bad[worst][1], victims))
        held[worst] = (f"with it in the list: {bad[worst][0]} wrong names, "
                       f"{bad[worst][1]} right names lost by listed reciters ({victims})")
        kept.remove(worst)

    def tally(result, pick):
        k = pick & result["played"]
        return int(k.sum()), int((result["named"] & (result["name"] == who))[k].sum()), int((result["named"] & (result["name"] != who))[k].sum())

    code_of = np.array([m[1] or "" for m in meta])
    phone = np.array([m[2] for m in meta])
    # a new reciter that is rarely named is only a name in the list: held too
    for c in cands:
        mine = [code for code in kept if owner_of[code]["id"] == c["id"]]
        if c["new"] and mine:
            n, right, _ = tally(now, np.isin(code_of, mine) & phone)
            if n and right / n < RIGHT_MIN:
                for code in mine:
                    held[code] = f"named right in only {right} of {n} test listens"
                    kept.remove(code)
    now = run(kept)
    report = []
    for c in cands:
        for x in c["recordings"]:
            code = x["source"]["mp3quran"]
            n, right, wrong = tally(now, (code_of == code) & phone) if code in kept else (0, 0, 0)
            report.append({"id": c["id"], "new": c["new"], "en": c["en"], "ar": c["ar"], "code": code, "kind": x["kind"],
                           "kept": code in kept, "why": held.get(code, ""), "listens": n, "right": right, "wrong": wrong,
                           "like_listed": round(like_own[code], 2) if code in like_own else None,
                           "nearest": [nearest[code][1], round(nearest[code][0], 2)] if code in nearest else None})
    write("decisions.json", report)
    print(f"kept: {len({r['id'] for r in report if r['kept'] and r['new']})} new reciters "
          f"({sum(r['kept'] and r['new'] for r in report)} recordings), {sum(r['kept'] and not r['new'] for r in report)} extra recordings "
          f"of listed reciters | held back: {sum(not r['kept'] for r in report)} recordings")
    for label, result, pick in (("listed recordings, today", base, listed_listen), ("listed recordings, after", now, listed_listen),
                                ("all recordings, after", now, np.ones(len(meta), bool))):
        for pace, sl in (("normal pace", False), ("Mujawwad", True)):
            for path, ph in (("clean", False), ("phone", True)):
                n, right, wrong = tally(result, pick & (slow == sl) & (phone == ph) & ~real)
                if n:
                    print(f"  {label:26s} {path:5s} {pace:12s} n={n:5d} right {100 * right / n:5.1f}% wrong {100 * wrong / n:4.1f}%")
    for label, result in (("today", base), ("after", now)):
        n, right, wrong = tally(result, real)
        print(f"  real phone recordings, {label}: named right {right} of {n}, wrong {wrong}")
    left = {}
    for k in np.where(now["played"] & now["named"] & (now["name"] != who) & ~slow)[0]:
        key = f"{rid_of[who[k]]} ({code_of[k] or 'listed'}) named {rid_of[now['name'][k]]}"
        left[key] = left.get(key, 0) + 1
    for key, n in sorted(left.items(), key=lambda kv: -kv[1]):
        print(f"  wrong name left at normal pace: {n} x {key}")
    # A reciter who is not in the list must get no name. Each kept new reciter plays the stranger in turn (its
    # own voiceprints taken out), against today's list and against the new one; so do the reciters held back.
    use = rows + [(v, num(owner_of[c]["id"]), c) for c in kept for v in vec[c]]
    V, own = np.stack([u[0] for u in use]), np.array([u[1] for u in use])
    strangers = {}
    for c in cands:
        if not c["new"]:
            continue
        codes = [x["source"]["mp3quran"] for x in c["recordings"]]
        k = np.isin(code_of, codes) & phone & ~slow
        if not k.any():
            continue
        group = "kept new reciters, each taken out in turn" if any(code in kept for code in codes) else "reciters held back"
        for label, rows_in in (("today", np.arange(len(V)) < len(rows)), ("after", own != num(c["id"]))):
            _, _, named, maybe = decide(E[k], V[rows_in], own[rows_in], threshold, lead)
            t = strangers.setdefault((group, label), [0, 0, 0])
            t[0], t[1], t[2] = t[0] + int(k.sum()), t[1] + int(named.sum()), t[2] + int(maybe.sum())
    for (group, label), (n, named, maybe) in strangers.items():
        print(f"  strangers ({group}), list of {label}: n={n} wrong name {100 * named / n:.1f}% wrong maybe {100 * maybe / n:.1f}%")
    for worst, w, lost, victims in rounds:
        print(f"  held by the gate: {worst}: {w} wrong names, {lost} right names lost ({victims})")
    reasons = {}
    for r in report:
        if not r["kept"]:
            key = re.sub(r"\(.*?\)|\d+", "#", r["why"].split(":")[0])[:70]
            reasons[key] = reasons.get(key, 0) + 1
    for k, v in sorted(reasons.items(), key=lambda kv: -kv[1]):
        print(f"  held {v:3d}: {k}")


LOST_OK = 0   # right names a candidate may take from listed reciters before it is held back
# The score a reciter added by this tool needs before he is named (the list's own limit is 0.60). A longer list
# gives a stranger a name more often: measured December 2026 going from 56 to 150 reciters, 3.6% to 6.7% of
# listens with one limit for all, 3.1% with 0.66 for the 94 added ones (who are then named right 95.4% of the
# time instead of 97.7%). vet decides with the list's own limit, which is the stricter test for wrong names.
NEW_LIMIT = 0.66


# ---------------------------------------------------------------- apply
def step_apply():
    decisions, cands = read("decisions.json"), {c["id"]: c for c in read("candidates.json")}
    kept = {}
    for d in decisions:
        if d["kept"]:
            kept.setdefault(d["id"], []).append(d["code"])
    path = TOOLS / "reciters.json"
    data = json.load(open(path, encoding="utf-8"))
    by_id = {r["id"]: r for r in data["reciters"]}
    for rid, codes in kept.items():
        c = cands[rid]
        sources = [x["source"] for x in c["recordings"] if x["source"]["mp3quran"] in codes]
        if rid in by_id:
            by_id[rid]["sources"] += [s for s in sources if s not in by_id[rid]["sources"]]
        else:
            data["reciters"].append({"id": rid, "en": c["en"], "ar": c["ar"], **({"page": c["page"]} if "page" in c else {}),
                                     "limit": NEW_LIMIT, "sources": sources})
    lines = ",\n".join("    " + json.dumps(r, ensure_ascii=False) for r in data["reciters"])
    open(path, "w", encoding="utf-8").write('{\n  "note": ' + json.dumps(data["note"], ensure_ascii=False) + ',\n  "reciters": [\n' + lines + "\n  ]\n}\n")
    print(f"reciters.json: {len(data['reciters'])} reciters, {sum(len(r['sources']) for r in data['reciters'])} recordings")


if __name__ == "__main__":
    steps = {"list": step_list, "fetch": step_fetch, "embed": step_embed, "vet": step_vet, "apply": step_apply}
    if len(sys.argv) != 2 or sys.argv[1] not in steps:
        raise SystemExit(__doc__)
    steps[sys.argv[1]]()
