# Qari Finder

[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPL--3.0--or--later-blue.svg)](LICENSE)

Hold your phone near a Quran recitation. In about 10 seconds Qari Finder tells you who is reciting, if the
reciter is in its list. If it is not sure, it says "Not in my list" instead of guessing.

Free, no ads, no account, no server. The sound is analysed on your device and never leaves it.

- Web app (installable, works offline). Its address will be https://qari.open-waqf.org (not online yet).
- Android app: built from the same code with Capacitor
- Languages: English, Arabic, French, Spanish, Italian

## How it works

1. The microphone is opened for 10 seconds, raw (no echo cancelling, noise suppression or gain control).
2. A speaker-recognition model (WeSpeaker ResNet34-LM, 26 MB, run with ONNX Runtime Web) turns four overlapping
   4-second pieces into voice embeddings: 256 numbers that describe a voice, not the words or the recording.
3. The mean embedding is compared with the voiceprints of the reciters in the list
   (`app/public/models/voiceprints.json`).
4. If the best score is 0.60 or more, the app names that reciter. If not, it answers "Not in my list".

Nothing is trained in this repository. Adding a reciter means making a voiceprint from a few minutes of their
recitation. See [CONTRIBUTING.md](CONTRIBUTING.md).

Each reciter has one voiceprint per recording source and style, plus a twin made by passing the same audio through
a simulated phone path (a measured loudspeaker-to-phone-microphone response and microphone noise). The twin is
what makes far recordings work.

## How good is it

Measured on 62 real recordings (`app/tests/fixtures/phone`): a laptop loudspeaker playing studio recitations, a
moto g75 recording with its raw microphone, one room. None of this audio was used to make voiceprints. The list
had 45 reciters.

| Phone position | Named right | Named wrong | "Not in my list" for a reciter in the list |
|----------------|-------------|-------------|--------------------------------------------|
| 30 cm          | 27 of 31    | 0 of 31     | 4 of 31                                    |
| 2 m            | 23 of 31    | 0 of 31     | 8 of 31                                    |

When the true reciter is removed from the list first (so the right answer is no name), the app still gave a name
in 2 of 62 cases.

These numbers are a test in this repository (`app/tests/unit/phone-recordings.test.ts`). The build fails if a
change makes them worse.

Known limits, stated plainly:

- One phone, one room, one loudspeaker. Other phones and rooms are not measured yet.
- Studio recordings only. Live prayers in a mosque, with echo and a crowd, are not measured.
- Abdul Basit Abdus Samad in the Mujawwad style is often answered with "Not in my list".
- Two reciters with very close voices can be confused. The 0.60 rule exists to keep that rare.
- A person imitating a reciter, or a reciter who is not in the list but sounds like one who is, can get a name.

## Repository

| Folder   | What it is                                                                                  |
|----------|---------------------------------------------------------------------------------------------|
| `app/`   | The app: Vite, Lit, TypeScript, ONNX Runtime Web, Capacitor (Android). See `app/README.md`.   |
| `tools/` | Python tools that make the voiceprints and the test recordings. See `tools/README.md`.       |

## Quick start

```bash
cd app
npm install
npm run dev        # http://localhost:5173
npm run check      # typecheck, unit tests (with the accuracy gate), build, browser tests
```

Needs Node 24. Phone, Android and release commands: see `app/README.md`.

## Privacy

See [PRIVACY.md](PRIVACY.md). Short version: the app has no server and sends nothing. A browser test
(`app/tests/e2e/interface.spec.ts`, "nothing is sent to another server") checks it.

## Licence and credits

The code is under GPL-3.0-or-later. The voice model, the audio sources and the libraries have their own licences:
see [NOTICE.md](NOTICE.md). The recitations belong to their reciters.
