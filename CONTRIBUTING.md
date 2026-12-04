# Contributing to Qari Finder

Thank you for helping. The most useful contributions are new reciters and test recordings from other phones.

## Setup

- App: Node 24. `cd app && npm install && npm run dev`.
- Tools: Python 3 and ffmpeg. See `tools/README.md`.

## Add a reciter

No training is needed. A reciter is a voiceprint made from a few minutes of audio.

1. Add an entry to `tools/reciters.json`: an `id`, the name in English and Arabic, and at least one source
   (a folder of everyayah.com, or a folder of the manhuw collection). Add one source per style
   (Murattal and Mujawwad are different sources).
2. `python fetch_audio.py` downloads the audio into `tools/.cache` (never committed).
3. `python enroll.py` rewrites `app/public/models/voiceprints.json`.
4. `python evaluate.py` prints the scores on the real phone recordings. They must not get worse.
5. `cd ../app && npm run test:unit` runs the same check in the app's own code.

A new reciter can take answers away from a reciter with a close voice. If step 4 shows that, say so in the pull
request instead of lowering the limits in the test.

## Add test recordings

Recordings from another phone or room make the numbers more honest. `tools/README.md` explains the recording rig:
the laptop plays test clips, the phone records them, `make_fixtures.py` cuts them for the tests.

## Rules for code

- Every fix comes with a test that fails without the fix.
- The app sends nothing to any server. A browser test checks it.
- The five languages stay complete (`app/src/core/i18n.ts`); TypeScript refuses a missing text.
- Run `npm run check` in `app/` before a pull request. GitHub runs the same command.
- Branch from `develop`. Commit messages: one short line, `type: what changed`.

## Licence

By contributing you agree that your work is under GPL-3.0-or-later.
