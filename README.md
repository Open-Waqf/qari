# Qari Finder

[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPL--3.0--or--later-blue.svg)](LICENSE)

Hold your phone near a Quran recitation. In about 10 seconds Qari Finder tells you who is reciting, if the
reciter is in its list. If it is not sure, it says "Not in my list" instead of guessing.

Free, no ads, no account, no server. The sound is analysed on your device and never leaves it.

- Web app (installable, works offline): https://qari.open-waqf.org
- Android app: built from the same code with Capacitor
- Languages: English, Arabic, French, Spanish, Italian

## How it works

1. The microphone is opened for 10 seconds, raw (no echo cancelling, noise suppression or gain control).
2. A speaker-recognition model (WeSpeaker ResNet34-LM, 26 MB, run with ONNX Runtime Web) turns four overlapping
   4-second pieces into voice embeddings: 256 numbers that describe a voice, not the words or the recording.
3. First the sound itself is checked. If it is too quiet, or steady like room noise or a fan (a voice rises and
   falls many times a second), the app answers "I do not hear a recitation" and names nobody, whatever the score.
   Reason: on a real phone, the noise of a quiet room once scored 0.605 for a reciter.
4. The mean embedding is compared with the voiceprints of the reciters in the list
   (`app/public/models/voiceprints.json`).
5. If the best score is 0.60 or more, the app names that reciter. If not, it answers "Not in my list".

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

A second, larger test uses held-out audio of every reciter passed through a simulated phone path (about 760
listens of 10 seconds, from the recordings with at least one minute of held-out audio). It is harsher than the real recordings and shows what 62 clips cannot:

| Recitation                                  | Named right | Named wrong | Reciter removed from the list, still named |
|---------------------------------------------|-------------|-------------|--------------------------------------------|
| Normal pace (Murattal)                      | 90%         | 0.8%        | 3.8%                                       |
| Slow and melodic (Mujawwad, 2 recordings)   | 52%         | 7.7%        | 38%                                        |

Known limits, stated plainly:

- A wrong name is rare but not impossible: about 1 listen in 100 in the larger test.
- Slow, melodic recitation (Mujawwad) is the weak spot. The voice model was trained on speech, and on long sung
  vowels it hears the style more than the person. The app says so when it answers "Not in my list".
- One phone, one room, one loudspeaker. Other phones and rooms are not measured yet.
- Studio recordings only. Live prayers in a mosque, with echo and a crowd, are not measured.
- A person imitating a reciter, or a reciter who is not in the list but sounds like one who is, can get a name.

Two ideas were measured and not kept (details in `tools/README.md`): listening longer than 10 seconds, and several
voiceprints per reciter.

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
