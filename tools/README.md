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

## How the numbers were measured

- The lead rule (the best reciter must be 0.05 ahead of the second) was measured in December 2026 on the
  simulated phone test and the real recordings: wrong names at normal pace 0.8% to 0%, for 0.4% fewer right names.
  `enroll.py` writes it into the voiceprints file as `lead`; the app and `evaluate.py` apply it.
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

## Measured and not kept

Both were tested on held-out audio of every source through the simulated phone path (December 2026).

- **Listening longer.** 16, 20 and 30 seconds, fixed or "keep listening until sure". With the 0.60 limit, right
  names go from 90% to 93% (normal pace), but wrong names double (0.8% to 1.8%) and a removed reciter is named
  10% of the time instead of 3.8%: a longer average makes every score rise, also for the wrong reciter. With the
  limit raised to keep false names equal, the gain is about 2 points for three times the waiting.
- **Several voiceprints per source** (2, 3 or 5 clusters, or every chunk). Never better than one mean per source
  at the same false-name rate, and clearly worse at a strict one.
- **Shahriar Parhizgar** (everyayah `Parhizgar_48kbps`) was added and removed again in December 2026: named in 0 of
  42 held-out listens, even on clean audio (his own score median 0.48). A reciter the app can never name should not
  be in its list.
- **A "laptop listens" voiceprint twin** (December 2026): the phone's speaker to a laptop microphone was measured
  on half of the reciters and a third voiceprint per source made through that path. On the other half: 26 named
  instead of 25 of 30, but a removed reciter was named 4 times instead of 1. Not kept.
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
