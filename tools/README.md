# Tools

Python tools that make the voiceprints the app ships and the recordings its tests use. Nothing here runs in
the app.

## Setup

```bash
cd tools
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

Also needed: `ffmpeg` (and `ffplay` for the recording rig).

## Files

| File                        | What it does                                                                                 |
|-----------------------------|----------------------------------------------------------------------------------------------|
| `reciters.json`             | The list of reciters and where their audio comes from.                                       |
| `fetch_audio.py`            | Downloads that audio into `tools/.cache` (never committed).                                   |
| `enroll.py`                 | Makes `app/public/models/voiceprints.json`.                                                   |
| `evaluate.py`               | Scores the voiceprints on the real phone recordings, the same way the app decides.            |
| `heldout.py`                | Scores every reciter on audio that made no voiceprint, clean and simulated phone. The gate for a new reciter. |
| `make_fixtures.py`          | Cuts rig recordings into `app/tests/fixtures/phone` and writes `golden.json` (parity check).  |
| `make_raw_fixtures.py`      | Keeps chosen rig recordings raw at 48 kHz in `app/tests/fixtures/phone-raw` (converter test).  |
| `qari_voice.py`             | Shared code: audio loading, features, model, simulated phone path.                            |
| `phone_path.json`           | The measured loudspeaker-to-phone response and microphone noise (two curves, no audio).       |
| `rig/make_playlist.py`      | Cuts one 10 s test clip per reciter source.                                                   |
| `rig/rig.py`                | Plays the clips on the laptop while the phone browser records them.                           |
| `rig/measure_phone_path.py` | Makes `phone_path.json` from rig recordings.                                                  |

## Enrolment and test audio never mix

- everyayah.com sources: surah 36 makes the voiceprint, surah 18 is only ever a test.
- manhuw sources: every file but the last makes the voiceprint, the last file is only ever a test.
- mp3quran.net sources (one file per surah): the first 4 minutes of surahs 36, 50 and 67 make the voiceprint,
  the first 200 seconds of surahs 18, 19 and 55 are only ever a test. Only the start of each file is downloaded.

## How the numbers were measured

- The lead rule (the best reciter must be 0.05 ahead of the second) was measured in December 2026 on the
  simulated phone test and the real recordings: wrong names at normal pace 0.8% to 0%, for 0.4% fewer right names.
  `enroll.py` writes it into the voiceprints file as `lead`; the app and `evaluate.py` apply it.
- The early answer (0.70 score and 0.15 lead after 4, 6 or 8 seconds) was measured in December 2026 on the
  same tests plus 30 reciters who are not in the list: no wrong early name on real or simulated phone listens, and
  1 wrong in 887 listens with noise, echo or low quality (another reciter playing behind the voice). `evaluate.py`
  prints it; `app/tests/unit/phone-recordings.test.ts` enforces it.
- The 0.60 limit was set on clean audio only, with each test reciter removed from the list in turn (the right
  answer is then no name). It was not tuned on the phone recordings.
- The phone recordings are the final check: 31 clips at 30 cm and 31 at 2 m, moto g75, laptop loudspeaker.
  `evaluate.py` prints the result; `app/tests/unit/phone-recordings.test.ts` enforces it.
- The app's TypeScript features are checked against this Python code with `golden.json`
  (`app/tests/unit/fbank.test.ts`).

## The converter matters as much as the model

`qari_voice.load` converts every file to 16 kHz with ffmpeg's soxr, a studio-grade converter. The app converts the
microphone itself (`app/public/processors/resampler-processor.js`). Until 0.3.0 that converter was a soft 63-point
filter, and the 16 kHz fixtures hid it: on 62 raw phone recordings it named 41 reciters where soxr named 55. The
sharp filter that replaced it names 53. When the converter, the model or the voiceprints change, measure on raw
48 kHz recordings through the app's converter, not only on the 16 kHz fixtures.

## Adding reciters from mp3quran.net

Checked in December 2026 on five reciters already in the list, with their mp3quran audio against the shipped
voiceprints (made from other sources):

- Four files sampled at 22 kHz or more: named in 78 of 80 clean listens and 78 of 80 simulated phone listens, no
  wrong name. A voiceprint made from the mp3quran file is nearly the shipped one (0.96 to 0.97).
- One file sampled at 11 kHz (nothing above 5.5 kHz): named in 0 of 20. `fetch_audio.py` now refuses such files.
- The same reciter can sound like two voices: the shipped Murattal and Mujawwad voiceprints of one reciter score
  0.42 against each other. So list every recording of a reciter as its own source.
- A voice can change from one surah to another. On 10 reciters, tested on three surahs that made no voiceprint:
  a voiceprint from one surah named 460 of 600 listens (two reciters 0 of 60), from three surahs 573 of 600.
  That is why an mp3quran source enrols from three surahs.
- A folder can mix reciters: everyayah's `Salah_Al_Budair_128kbps` has Budair in surah 36 and Abdul Bari
  Ath-Thubaity in surah 18 (0.96 against Ath-Thubaity's own surah 18 from mp3quran, 0.41 against Budair's). Its
  source carries `"test_is": "abdulbari_thubaity"`, and the two phone recordings cut from it are labelled so.
- The simulated microphone noise of the phone twin has one fixed seed per source (`enroll.py`), so adding or
  moving a reciter leaves every other voiceprint exactly as it was.
- Limit: a reciter with a single recording is tested on other surahs of that same recording. That says he is
  told apart from the others, not that another recording of him will be named.

Batch 1 (December 2026), 47 to 56 reciters: nine added, Sahl Yasin and Salah Al-Budair given a second source.
Held-out test, simulated phone, normal pace: named right 91.1% to 94.8%, named wrong 0% both, a removed reciter
still named 4.7% to 3.0%. Real phone recordings: 50 to 53 of 62 named right, 0 wrong. Mujawwad stays weak (48%
right, 6.5% wrong).

## Measured and not kept

Both were tested on held-out audio of every source through the simulated phone path (December 2026).

- **Listening longer.** 16, 20 and 30 seconds, fixed or "keep listening until sure". With the 0.60 limit, right
  names go from 90% to 93% (normal pace), but wrong names double (0.8% to 1.8%) and a removed reciter is named
  10% of the time instead of 3.8%: a longer average makes every score rise, also for the wrong reciter. With the
  limit raised to keep false names equal, the gain is about 2 points for three times the waiting.
- **Several voiceprints per source** (2, 3 or 5 clusters, or every chunk). Never better than one mean per source
  at the same false-name rate, and clearly worse at a strict one.
- **Capping the deep sound of the simulated phone path.** `phone_path.json` was measured as phone sound divided by
  original sound, and under about 150 Hz the originals are almost silent, so the curve boosts 0 to 90 Hz about 10
  times (`rig/measure_phone_path.py`). On the 31 near phone recordings the real share of energy under 100 Hz is
  1.4% (median), the simulation gives 3.4% (max 92%); capping the gain under 156 Hz at its 156 Hz level gives 1.8%
  (max 5%), much closer to real. All voiceprints were rebuilt with the cap (December 2026) and changed almost
  nothing: real phone recordings 53 to 52 of 62 named right (Tablawi at 2 m fell just under the line), 0 wrong both;
  held-out phone test 94.8% to 94.7% right, 0 wrong both. Not kept, by the rule "keep only if no test gets
  worse". The deep-sound fault is real but does not matter for the answers; worth fixing only together with a new
  measurement of the phone path (for example a second phone).
- **Shahriar Parhizgar** (everyayah `Parhizgar_48kbps`) was added and removed again in December 2026: named in 0 of
  42 held-out listens, even on clean audio (his own score median 0.48). A reciter the app can never name should not
  be in its list.
- **A "laptop listens" voiceprint twin** (December 2026): the phone's speaker to a laptop microphone was measured
  on half of the reciters and a third voiceprint per source made through that path. On the other half: 26 named
  instead of 25 of 30, but a removed reciter was named 4 times instead of 1. Not kept.
- **Mustafa Ismail** (mp3quran, Murattal and Mujawwad) was tried in batch 1 and not kept: named in 108 of 120 of
  his own listens, but he took a real phone recording of Al-Minshawi's Mujawwad (score 0.69). Slow Egyptian
  Mujawwad voices are too close for this model.
- **Subtracting the mean recitation embedding before scoring** (December 2026): no gain (normal pace 93.1%
  against 94.8% at the same stranger-named rate). **AS-norm** with the reciter list as cohort looked promising
  (55 against 51 of 60 real recordings, Mujawwad strangers named 4 against 23) but gave 5 wrong names at normal
  pace where plain cosine has none: to be studied on its own, not adopted.
- **Mujawwad** stays hard in every variant: the right reciter is ranked first in only about 60% of 10-second
  listens. Pauses are not the cause (1.2% of listens are mostly pause). A model trained on recitation or singing
  would be the real fix.

## Record with another phone

```bash
python rig/make_playlist.py ~/qari-rig            # cuts the test clips
adb reverse tcp:8765 tcp:8765                     # phone plugged in
python rig/rig.py ~/qari-rig near                 # then open http://localhost:8765/ on the phone, tap Start
python rig/rig.py ~/qari-rig far                  # again, phone at 2 m
python make_fixtures.py ~/qari-rig                # writes app/tests/fixtures
```

The rig workspace stays outside the repository.
