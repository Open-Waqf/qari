# Contributing to Qari Finder

Thank you for helping. The most useful contributions are new reciters and test recordings from other phones.

## Setup

- App: Node 24. `cd app && npm install && npm run dev`.
- Tools: Python 3 and ffmpeg. See `tools/README.md`.

## Add a reciter

No training is needed. A reciter is a voiceprint made from a few minutes of audio.

1. Add an entry to `tools/reciters.json`: an `id`, the name in English and Arabic, the reciter's page name on
   mp3quran.net if there is one (`"page": "yasser"` for www.mp3quran.net/eng/yasser; open it and check the name), and at least one source
   (a folder of everyayah.com, a folder of the manhuw collection, or a recording of mp3quran.net such as
   `{"mp3quran": "maher/r1"}`; when that site has no usable file, a folder of quranicaudio.com such as
   `{"quranicaudio": "abdul_basit_murattal"}`). Add one source per recording and style: Murattal and Mujawwad, or an old and a
   new recording of the same reciter, can sound like two different voices to the model.
2. `python fetch_audio.py` downloads the audio into `tools/.cache` (never committed). It refuses a file sampled
   below 16 kHz: such a file has no sound up to 8 kHz and the reciter would not be named.
3. `python enroll.py` rewrites `app/public/models/voiceprints.json`. Voiceprints already in the file stay as they
   are; only the new source is computed.
4. `python heldout.py` scores every reciter on audio that made no voiceprint, clean and through the simulated
   phone path. Run it before and after. The new reciter must be named in most of his listens, and for everyone
   together "named wrong" and "removed: named" must not go up. A reciter the app cannot name is not added.
5. `python evaluate.py` prints the scores on the real phone recordings. They must not get worse.
6. `cd ../app && npm run test:unit` runs the same check in the app's own code.

A new reciter can take answers away from a reciter with a close voice. If step 4 or 5 shows that, say so in the
pull request instead of lowering the limits in the test.

To add many reciters from mp3quran.net at once, use `python batch.py` (see `tools/README.md`): it downloads,
checks each candidate against the list and holds back the ones that would cost a wrong name or a lost name.
Reciters added this way carry `"limit": 0.66`: they need a higher score than the others before the app names
them, so that a longer list does not make the app guess more.

## Add test recordings

Recordings from another phone or room make the numbers more honest. `tools/README.md` explains the recording rig:
the laptop plays test clips, the phone records them, `make_fixtures.py` cuts them for the tests.

## Rules for code

- Every fix comes with a test that fails without the fix.
- The app sends nothing to any server. A browser test checks it.
- The eleven languages stay complete (`app/src/core/i18n.ts`); TypeScript refuses a missing text.
- Run `npm run check` in `app/` before a pull request. GitHub runs the same command.
- Branch from `develop`. Commit messages: one short line, `type: what changed`.

## Licence

By contributing you agree that your work is under GPL-3.0-or-later.
