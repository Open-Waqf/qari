# Qari Finder

[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPL--3.0--or--later-blue.svg)](LICENSE)

Hold your phone near a Quran recitation. In 10 seconds or less Qari Finder tells you who is reciting, if the
reciter is in its list. If it is not sure, it says "Not sure" or "I do not recognise this voice" instead of guessing.

Free, no ads, no account, no server. The sound is analysed on your device and never leaves it.

- Web app (installable, works offline): https://qari.open-waqf.org
- Android app: [on Google Play](https://play.google.com/store/apps/details?id=org.openwaqf.qari), built from the same
  code with Capacitor. The web app links to it in its bottom line, except on an iPhone or iPad (no Google Play
  there) and inside the Android app.
- Languages: English, Arabic, French, Spanish, Italian, Indonesian, Urdu, Turkish. Urdu is written right to left
  and shows each reciter by his Arabic name, like Arabic. Indonesian, Urdu and Turkish (December 2026) were
  translated without a native speaker's review; corrections are welcome.

## How it works

1. The microphone is opened for 10 seconds, raw (no echo cancelling, noise suppression or gain control). The app
   checks what the browser really applied and asks again if it was ignored: Firefox with anti-fingerprinting on
   (`privacy.resistFingerprinting`) drops the first request, and its cleaned sound scored about 0.08 lower (Maher
   Al-Muaiqly: 0.58 to 0.65 cleaned, 0.71 after asking again). If a browser still cleans, the app says so.
   Its sound (48 or 44.1 kHz) is converted to 16 kHz by a sharp filter: the voice model listens closely to the top
   of the band, and a soft converter cost one name in four (see "How good is it").
2. A speaker-recognition model (WeSpeaker ResNet34-LM, 13 MB with its weights stored at half precision, run with
   ONNX Runtime Web) turns four overlapping
   4-second pieces into voice embeddings: 256 numbers that describe a voice, not the words or the recording.
3. First the sound itself is checked. If it is too quiet, or steady like room noise or a fan (a voice rises and
   falls many times a second), the app answers "I do not hear a recitation" and names nobody, whatever the score.
   Steadiness is measured on the voice band only (300 to 3400 Hz): room noise lives mostly below it, and its slow
   drift looked like a voice when the whole sound was measured. Reason for the check: room noise scores about
   0.60 for one reciter, Abdullah Al-Juhani, whose listed recording is itself as steady as noise.
   If the microphone is set too loud and cuts the sound flat, the app answers "The sound is too loud" and says to
   move away or lower the microphone level: always when 5% of the samples sit at full scale, and from 1% when no
   reciter is clearly recognised.
4. The mean embedding is compared with the voiceprints of the reciters in the list
   (`app/public/models/voiceprints.json`).
5. The app names the best reciter only if its score is 0.60 or more AND it is at least 0.05 ahead of the second
   reciter. Otherwise, a best score of 0.50 or more gets "Not sure, move closer and try again", and anything lower
   gets "I do not recognise this voice". The 94 reciters added in bulk in December 2026 need 0.66 instead of 0.60 (`limit` in
   the voiceprints file): with 150 voices in the list instead of 56, a voice the app does not know is more
   often close to one of them (see "How good is it"). Abdullah Al-Juhani needs 0.66 too: room noise reaches 0.62
   against his voiceprint (step 3). So does Abdul Basit Abdus Samad: slow recitation by another reciter sounds
   most like his voiceprint, and he received most of the wrong names of the larger test. His Murattal voiceprint
   made from three surahs needs only 0.60: other voices are not close to it.
6. A "Not sure" whose best reciter is at least 0.10 ahead of the second shows that name as a guess: "Maybe, not
   sure", in amber, never as "Reciter found". The list of reciters heard this session shows it in amber with
   "Maybe"; found names are green. A later sure answer for the same reciter turns it green, a later guess never
   turns a green one amber.
7. A clear voice is named before the 10 seconds are over. Each 4-second piece is processed while the app still
   listens; after each one, if the mean so far scores 0.70 or more AND is 0.15 ahead of the second reciter (much
   stricter than the final rule), and the sound heard so far passes the check of step 3, the app answers at once
   and closes the microphone. "Maybe" and "Not sure" always wait the full 10 seconds. Measured December 2026: no
   wrong early name in the 62 real recordings, in about 1260 simulated phone listens, or in 720 listens of 30
   reciters who are not in the list; 29 of the 62 real recordings are named early, and the mean wait goes from
   10 to 8.2 seconds, with the same right names in total.
8. Under a name (found or "Maybe"), "Hear more" opens the reciter's page on mp3quran.net in the browser (in the
   app's language when the site has it: Arabic, French, Spanish, Indonesian, Urdu, Turkish; else English), and "Share" opens the phone's share menu with the name and the app's address.
   146 of the 150 reciters have a page; the page names are in `tools/reciters.json` (`page`), checked by hand
   for the first 56 and taken from mp3quran.net's own list for the others.

Nothing is trained in this repository. Adding a reciter means making a voiceprint from a few minutes of their
recitation. See [CONTRIBUTING.md](CONTRIBUTING.md).

Each reciter has one voiceprint per recording source and style, plus a twin made by passing the same audio through
a simulated phone path (a measured loudspeaker-to-phone-microphone response and microphone noise). The twin is
what makes far recordings work.

## How good is it

Measured on 62 real recordings (`app/tests/fixtures/phone`): a laptop loudspeaker playing studio recitations, a
Android phone recording with its raw microphone, one room. None of this audio was used to make voiceprints. Measured
with 56 reciters and again with 150 (December 2026): the same table both times.

| Phone position | Named right | Named wrong | No name for a reciter in the list |
|----------------|-------------|-------------|-----------------------------------|
| 30 cm          | 29 of 31    | 0 of 31     | 2 of 31                           |
| 2 m            | 25 of 31    | 0 of 31     | 6 of 31                           |

Of the 8 listens without a name, 5 showed the right reciter as a "maybe". When the true reciter is removed from the
list first (so the right answer is no name), the app still gave a name in 1 of 62 cases with 56 reciters and in
2 of 62 with 150 (1 of 62 since Abdul Basit needs a score of 0.66).

These numbers are a test in this repository (`app/tests/unit/phone-recordings.test.ts`). The build fails if a
change makes them worse.

Those 62 clips are stored at 16 kHz, already converted by a studio-grade converter, so they do not test the app's
own converter. In December 2026, 62 new clips (one per recording, 47 reciters) were recorded raw at 48 kHz and
passed through the app's converter:

| Who listens                              | Studio-grade converter | App's converter up to 0.3.0 | App's converter now |
|------------------------------------------|------------------------|-----------------------------|---------------------|
| Phone, 30 cm from a laptop loudspeaker   | 55 of 62               | 41 of 62                    | 53 of 62            |
| Laptop, 30 cm from the phone's speaker   | 49 of 62               | 42 of 62                    | 48 of 62            |

No wrong name in any cell. A 44.1 kHz microphone gives the same counts as a 48 kHz one. Six of the raw phone clips
are a test (`app/tests/unit/phone-raw.test.ts`); five of them got no name with the old converter.

A second, larger test (`tools/heldout.py`) uses audio of every reciter that made no voiceprint, passed through a
simulated phone path: about 10200 listens of 10 seconds. It shows what 62 clips cannot:

| Recitation                                  | Named right | Named wrong | Reciter removed from the list, still named |
|---------------------------------------------|-------------|-------------|--------------------------------------------|
| Normal pace (Murattal), 10051 listens       | 95.8%       | 0% (1)      | 3.3%                                       |
| Slow and melodic (Mujawwad, 3 recordings)   | 56%         | 2.9%        | 6.6%                                       |

Measured with 150 reciters (December 2026). With the 56 reciters before, the same test gave 94.8% / 0% / 3.0% at
normal pace, and with 47 reciters 91.1% / 0% / 4.7%. Every reciter added must pass this test without making the
others worse: the 56 reciters of the list before went from 94.8% to 95.1%, and none of them lost a right name or
a right "maybe". The 0.60 and 0.05 limits were chosen on earlier runs of this kind of data, so it is a good sign,
not a proof on new audio.

A longer list makes guessing more likely: with one limit of 0.60 for all 150 reciters, a reciter taken out of
the list was still given a name in 6.7% of his listens (3.6% with the 56). That is why the 94 reciters added in
bulk need 0.66: it brings this back to 3.1%, and they are named right in 95.4% of their listens instead of
97.7%. No real phone recording of these 94 exists yet; on a real phone they will be named less often than in
this simulation.

Reciters added from mp3quran.net get their voiceprint from three surahs (36, 50, 67) and are tested on three
others (18, 19, 55): a voice can change from one surah to another. Abdul Basit's Murattal comes the same way from
quranicaudio.com, because mp3quran.net only has it at 11 kHz. On 10 reciters, a voiceprint from one surah
named 460 of 600 listens of other surahs, a voiceprint from three surahs 573 of 600.

The "maybe" guess of step 6 was measured in December 2026 on 186 real recordings (the two tables above):

| Rule for a "maybe" name                         | Right | Wrong | Reciter removed from the list, still gets a "maybe" name |
|-------------------------------------------------|-------|-------|----------------------------------------------------------|
| Every "Not sure" (score 0.50 or more)           | 17    | 9     | 75 of 186                                                |
| Score 0.50 or more and 0.05 ahead of the second | 14    | 2     | 29 of 186                                                |
| Score 0.50 or more and 0.10 ahead (the rule)    | 10    | 0     | 4 of 186                                                 |

The rule was chosen on these same recordings, so it is a good sign, not a proof. A test keeps "maybe, wrong" at
zero on the 62 clips of the repository.

Known limits, stated plainly:

- A "maybe" name is a guess. For a reciter who is not in the list it showed someone else's name in about 2 of 100
  listens of the larger test (0 of the 62 real recordings with 150 reciters, 2 with 56). The more reciters in the
  list, the more often a stranger is close to one.
- A wrong name is rare but not impossible: none at normal pace in the larger test, about 3 in 100 for Mujawwad.
- Slow, melodic recitation (Mujawwad) is the weak spot. The voice model was trained on speech, and on long sung
  vowels it hears the style more than the person. The app says so when it answers "I do not recognise this voice".
- The 94 reciters added in December 2026 have no real phone recordings in the tests. On their held-out audio
  through the simulated phone path they were named in 95 of 100 listens; on a real phone expect fewer, because they
  need a score of 0.66 instead of 0.60. Most of them have a single recording, tested on other surahs of that same
  recording.
- Indonesian, Urdu and Turkish were translated without a native speaker's review.
- The check of step 3 can still take a real recitation for a steady noise and answer "I do not hear a
  recitation": 1 of 62 laptop recordings and 2 of 62 phone recordings in December 2026 (5 and 2 before the check
  moved to the voice band). Abdullah Al-Juhani's listed recording is blocked on both: it is as steady as noise.
  The noise side rests on little: one phone and one laptop in one room, and the worst noise (2.4) is close to the
  limit (2.5). More recordings are needed before the limit moves.
- A microphone set too loud cuts the sound flat and ruins the answer. The app now says "The sound is too loud"
  instead of guessing: of 24 laptop recordings with the microphone at 100%, 6 are named right, 18 get that answer
  and none a wrong name (with no rule: 13 right and one wrong). Seen on one laptop only; no phone recording came
  near full scale (highest peak 0.03).
- Loud noise close to the voice is the hardest case measured. With a hiss only 5 dB under the voice (simulated),
  102 of 221 listens are named right and 35 get "I do not hear a recitation". Moving closer is the only fix.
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

Found a security problem? [SECURITY.md](SECURITY.md) says how to report it in private.

## Licence and credits

The code is under GPL-3.0-or-later. The voice model, the audio sources and the libraries have their own licences:
see [NOTICE.md](NOTICE.md). The recitations belong to their reciters.
