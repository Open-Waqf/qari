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
| `enroll.py`                 | Makes `app/public/models/voiceprints.json`. Voiceprints already in the file are kept as they are; only new sources are computed (`--all` remakes everything). |
| `batch.py`                  | Adds many mp3quran.net reciters at once, with automatic checks (see below).                   |
| `evaluate.py`               | Scores the voiceprints on the real phone recordings, the same way the app decides.            |
| `heldout.py`                | Scores every reciter on audio that made no voiceprint, clean and simulated phone. The gate for a new reciter. |
| `make_fixtures.py`          | Cuts rig recordings into `app/tests/fixtures/phone` and writes `golden.json` (parity check).  |
| `make_raw_fixtures.py`      | Keeps chosen rig recordings raw at 48 kHz in `app/tests/fixtures/phone-raw` (converter test).  |
| `check_opening.py`          | Checks on three real mp3quran files that only an opening by another voice is skipped.        |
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
- The phone recordings are the final check: 31 clips at 30 cm and 31 at 2 m, one Android phone, laptop loudspeaker.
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

Batch 2 (December 2026), 56 to 150 reciters, made with `batch.py` (next section). Of 222 recordings on
mp3quran.net with the six surahs (138 new reciters, 60 extra recordings of listed ones), 217 were usable and 148
were kept: 94 new reciters (107 recordings) and 41 extra recordings of 34 listed reciters.

- The 56 reciters of the list before, held-out test, simulated phone, normal pace: named right 94.8% to 95.1%,
  wrong 0% both. Over all their listens (clean and phone, 2381): right names 2269 to 2274, right "maybe" 29 to 27
  (the two became names), none lost. Real phone recordings: 53 of 62 right, 0 wrong, 5 right "maybe", early
  answers 29 of 62, all as before; a removed reciter still named 1 to 2 of 62.
- The 94 new reciters: named right in 95.4% of their simulated phone listens (97.7% with the limit 0.60), 0 wrong.
- The 41 extra recordings: today's voiceprints already named them in 78% of listens, now 96.5%.
- Mujawwad, the 56: wrong names 9 to 7 of 143 listens. One of the 7 is new (a clean Al-Minshawi listen named Ahmad
  Al-Ajmi, 0.64, by Al-Ajmi's mp3quran voiceprint). `vet` does not hold a recording for a wrong name on a Mujawwad
  listen; that recording was kept because of the next point.
- Ahmad Al-Ajmi: the listed recording (everyayah, ketaballah.net) is unlike three other sources of him (0.47
  against mp3quran, 0.44 against quranicaudio.com, 0.48 against everyayah's QuranExplorer folder; mp3quran and
  quranicaudio agree at 0.94). Today's voiceprint named the mp3quran recording in 0 of 60 listens. Both are now
  voiceprints of his. Not checked by ear. Abdullah Al-Juhani is similar: three sources, three voices (0.12, 0.28,
  0.57); his listed recording is also what room noise sounds like, and was checked by ear (see the noise section
  below).
- Held back: 43 new reciters and 15 extra recordings, each for a wrong name or for a right name or "maybe" taken
  from a listed reciter. Three listed voices have many close neighbours: Sahl Yasin, Fahad Al-Kandari and Bandar
  Baleela. 5 more recordings are sampled at 11 kHz. 56 reciters of the site lack one of the six surahs.
- A longer list gives a stranger a name more often. Each new reciter taken out of the list in turn: named 3.6% of
  his listens with the 56, 6.7% with all 150 at 0.60. With `"limit": 0.66` for the 94 new ones: 3.1%. The limit is
  written by `batch.py apply`, copied by `enroll.py`, and applied by the app, `heldout.py` and `evaluate.py`.
  Raising the limit for everybody was worse: 0.64 for all gives the 56 reciters 92.1% instead of 94.8% and 48
  instead of 53 real recordings.
- A looser rule was measured and not used. Letting a candidate take one right name from a listed reciter keeps 10
  more reciters, but Sahl Yasin goes from 111 to 105 right names of 140, Abdul Basit from 38 to 35 of 91. Holding
  candidates only for wrong names keeps 37 more, and the 56 fall to 91.7% (Sahl Yasin 111 to 78, Bandar Baleela
  115 to 96, Fahad Al-Kandari 106 to 83).
- Not measured: the new reciters on a real phone. For the 56, a limit of 0.66 would name 45 of the 62 real
  recordings instead of 53, so expect the new ones to be named less often than the simulation says.

## Noise, steadiness and sound that is too loud (December 2026)

Measured on 186 real 10 s recordings (the 62 phone recordings of the repository, and the same 62 clips recorded
raw by the phone at 30 cm and by a laptop microphone), 24 laptop recordings with the microphone at 100%, 73 noise
listens (the phone room-noise recording of the repository, 24 listens stitched from the 0.8 s of room before each
raw recording, 48 made-up noises: white, pink, brown, hum, fan) and one simulated listen per recording of the list
(221, through echo and noise).

- Room noise has a favourite reciter. 68 of the 73 noise listens are closest to Abdullah Al-Juhani, at 0.55 to
  0.62; the 5 that would get a name with no check all get his. His everyayah recording is itself as steady as noise
  (loud/soft 1.9 on the clean file). He now has `"limit": 0.66`: no noise listen is named even with no check. Listens
  of that recording score 0.56 to 0.73 for him here, so those between 0.60 and 0.66 become "maybe". Without that recording noise tops at
  0.59 (Abdul Basit), but his mp3quran voiceprint does not recognise it (0.54): not done. Checked by ear
  (surah 18 of both recordings, headset): the same reciter in both; the everyayah recording is clear and is not a
  live prayer, but has faint odd sounds; the mp3quran file opens with a basmalah read by someone else.
  On the held-out audio the limit changes one thing: a Mujawwad listen of Muhammad Al-Tablawi is no longer named
  Al-Juhani (Mujawwad wrong names 4.4% to 3.6% of 137 phone-path listens). The 62 phone recordings: no change.
- The steadiness check on the whole sound was wrong both ways. It blocked 5 of 62 laptop recordings (all 5 right
  names; the room noise there is only about 5 dB under the voice) and it let 36 of the 73 noise listens pass
  (12 of 12 real laptop room-noise listens: a low rumble drifts). On the voice band (300 to 3400 Hz, two
  one-pole high-pass and two one-pole low-pass filters), same limit 2.5: 0 of 73 noise listens pass, laptop right
  names 49 to 53, phone 56 to 56, repository recordings 53 to 53, no wrong name. Simulated: mosque echo (3 s)
  173 to 177 right of 221, real laptop noise as loud as the voice 134 to 204, pink noise 5 dB under 110 to 102
  (35 blocked, 8 of them right names; wrong names 1 to 0). A limit of 2.2 lets 6 of 12 laptop noise listens pass;
  2.8 costs right names. Weak point: the stitched noise has small level steps, which push its ratio up; one
  continuous minute of room noise per device would be better evidence.
- Sound cut flat by a microphone set too loud can be told apart cleanly: every one of the 24 recordings at 100%
  has 1.0% to 22.6% of its 16 kHz samples at or over 0.98 of full scale, none of the 124 normal raw recordings
  has any (highest peak 0.72 on the laptop, 0.03 on the phone). Simulated on 217 listens: 1% cut names 95.4%
  right, 3% cut 94.5%, 10% cut 84.3%, 20% cut 67.7% (97.7% uncut), no wrong name. On the 24 real ones, with the
  voice-band check: no rule gives 13 right and 1 wrong (Al-Minshawi's Mujawwad named Abdul Basit, 0.71, 14%
  cut); "too loud" only when no name gives the same; "too loud" always from 1% gives 0 right; the rule kept
  (always from 5%, and from 1% when there is no name) gives 6 right, 0 wrong, 18 "too loud".
- The 124 raw recordings are not part of the gates. With the 150 reciters they are named right 57 (phone) and 54
  (laptop) times of 62 before any check, 56 and 52 with the 56 reciters; no wrong name either way.
- The three recordings in `app/tests/fixtures/laptop` come from this work: a recitation over room noise, the room
  alone, and a recitation with the microphone at 100%.

## Abdul Basit and slow recitation (December 2026)

Slow recitation has a favourite reciter too. In the held-out test, 8 of the 10 wrong names (clean and phone path
together) were "Abdul Basit Abdus Samad", given to Mujawwad listens of Al-Minshawi and At-Tablawi. At normal
pace no single reciter stands out: when the true reciter is taken out of the list, the names given are spread
(Ad-Dossari 22, Al-Ghamdi 20, Al-Minshawi 20, Alafasy 20 of 9991 phone-path listens).

He now has `"limit": 0.66`, like Al-Juhani. Measured on the held-out phone path, before and after:

- Mujawwad (137 listens): wrong names 3.6% to 2.9% (5 to 4), a reciter taken out of the list still named 19.7%
  to 6.6%, named right 57.7% to 56.2%.
- Normal pace (9991 listens): 95.6% right, 0 wrong, 3.3% still named, all unchanged.
- Abdul Basit himself: named right 17 to 15 of his 47 phone-path listens. He was already the weakest listed
  reciter: his two Murattal recordings on mp3quran are 11 kHz files, and his Mujawwad one was held back by
  `batch.py vet` (1 wrong name, 7 right names taken from Al-Minshawi and others).
- The 62 real phone recordings (`evaluate.py`): 53 right and 0 wrong both; a removed reciter still named 2 to 1.

The sample is small: 137 slow listens of 3 recordings. The held-out numbers were read from the cached chunk
embeddings (`tools/.cache/heldout`), because the mp3quran test audio is no longer on disk and `heldout.py`
stops without it; the same code, with only that file check skipped, gives the published numbers to the digit.

### His Murattal, from three surahs (December 2026)

The Murattal voiceprint of the list came from one surah (everyayah, surah 36), and mp3quran.net has his Murattal
only at 11 kHz. quranicaudio.com has it at 44.1 kHz with one file per surah, so it got the recipe of the mp3quran
sources: surahs 36, 50 and 67 make the voiceprint, 18, 19 and 55 test it. It was added; nothing was removed.

A source can carry its own `"limit"`: this one has 0.60, his other voiceprints keep 0.66. `enroll.py` writes it on
the voiceprints of that source, and the app, `heldout.py` and `evaluate.py` use the limit of the closest voiceprint.

Before and after:

- Abdul Basit, the 47 phone-path listens of before: named right 15 to 28. His 60 new ones (surahs 18, 19, 55):
  0 to 55. One of the 60 is named Karim Mansouri; the old voiceprints gave the same wrong name.
- All others on the phone path: no change. On clean audio, two listens of about 10000 lost something: Karim
  Mansouri a name, Salah Al-Budair a "maybe" (Abdul Basit is now close behind them).
- Wrong names on the listens of before: 0 at normal pace and 7 in Mujawwad, unchanged. A reciter taken out of the
  list is named as often as before (3.3% at normal pace, 6.6% in Mujawwad).
- The 62 real phone recordings: 53 to 54 right, 0 wrong. His Murattal at 30 cm is named; at 2 m it goes from 0.43 to
  0.55, a right "maybe".
- One limit of 0.60 for all his voiceprints would name a removed Mujawwad reciter in 19.7% of listens, not 6.6%.

The recording is the same one as everyayah's as far as the voiceprints tell (0.87 alike), so this does not say how
well another recording of his would be named. His Mujawwad is still weak.

## Openings by another voice (mp3quran)

Many mp3quran files open with a few seconds that are not the reciter: a basmalah read by someone else, a jingle.
Measured December 2026 on the 477 files that make the voiceprints of the list: 219 open with 3 s that score about
0.0 against the reciter's own voiceprint (about 0.75 from 12 s on), in 69 of the 159 recordings. It lasts 3 s in
most files, up to 9 s in some.

Since then a new mp3quran voiceprint skips that opening (`opening_end` in `qari_voice.py`): the start of each file
is compared with the same file from 30 s on, and the first 3 s pieces are skipped until one sounds like the
reciter (0.4 or more). If he reads the basmalah himself, nothing is skipped. `python check_opening.py` checks it on
three real files (Al-Juhani: 6 s skipped twice; Al-Minshawi: nothing skipped).

The 442 voiceprints in the app were made before and are kept as they are. Making the 159 mp3quran ones again
with the rule was measured in December 2026 (`python enroll.py --remake mp3quran`): 99 changed (cosine 0.983 to
0.999, median 0.993; skipping the opening also moves where the other pieces fall), 60 came out identical. No gain:
held-out phone path right names 9635 to 9631 of 10128, wrong names 5 to 6 (a new Mujawwad one, Abdul Basit named
Al-Husary), right "maybe" 132 to 130; real phone recordings 53 right and 0 wrong both, a removed reciter still
named 2 to 3 of 62. So the shipped voiceprints were kept. The rule stays for new reciters, who have no older
voiceprint to compare with. The test listens of `heldout.py`
still start at 0 s, so their first listen of some surahs holds the opening: the measured accuracy is a little
lower than the real one, never higher.

## Adding many reciters at once (`batch.py`)

```bash
python batch.py list     # new reciters and extra recordings on mp3quran.net that have the six surahs of the recipe
python batch.py fetch    # downloads the start of the six surahs of each (about 27 MB a recording)
python batch.py embed    # makes their voiceprints and test listens (about a minute a recording)
python batch.py vet      # decides who is kept and who is held back, and why
python batch.py apply    # writes the kept ones into reciters.json
python enroll.py && python heldout.py && python evaluate.py
```

Work files stay in `tools/.cache/batch`. Names can be edited by hand in `candidates.json` after `list`; a later
`list` keeps them. A reciter with no Hafs recording carries his reading in the name, for example "(Warsh)".

`vet` holds a recording back when:

- a file is missing or sampled under 16 kHz;
- its own test surahs do not sound like its voiceprint (less than half of the listens reach 0.60): not one steady
  voice;
- a new reciter's voiceprint is as close to another reciter's as two recordings of one person (0.75 or more): a
  double entry or a wrong label. Measured on the 56 reciters of December 2026: two recordings of one reciter are
  0.82 alike (median), two different reciters at most 0.75 (99.9% of pairs under 0.68), and the one wrong label
  found so far scored 0.96;
- with it in the list, a listen at normal pace gets a wrong name, or a listed reciter loses a right name or a right
  "maybe" (held-out listens and the real phone recordings). The exact recording whose
  voiceprint did it is held, the worst first, until none is left;
- a new reciter is named right in less than half of his own simulated phone listens.

`vet` also prints how often a reciter who is not in the list gets a name, before and after: each kept new reciter
is taken out in turn and plays the stranger.

`apply` gives every new reciter `"limit": 0.66` (`NEW_LIMIT`): the score he needs to be named, higher than the
list's 0.60. `vet` itself decides with 0.60 for everybody, which is the stricter test for wrong names. Run `vet`
before `enroll.py`: it compares the candidates with the voiceprints file as it is.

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
- **Trying other speeds for sped-up or slowed-down clips** (December 2026). When the first answer is not a name,
  read the same sound at 4 other speeds (up to 6% faster or slower) and keep a name only at the limit + 0.05 with
  a lead of 0.10. Simulated on 217 listens: clips raised 6% named 60% to 90%, slowed 6% 42% to 91%, no wrong name
  added, strangers named 3.2% to 4.1%. Not kept: one pass of the voice model takes 1.42 s on a mid-range Android phone, so the
  16 extra passes add about 23 s to an unsure answer.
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
