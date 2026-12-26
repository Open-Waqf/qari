# Notices

Qari Finder's own code is under GPL-3.0-or-later (see `LICENSE`). It uses the work below.

## Voice model

- **WeSpeaker ResNet34-LM** (`app/public/models/voice.onnx`), trained on VoxCeleb2.
  Source: https://huggingface.co/Wespeaker/wespeaker-voxceleb-resnet34-LM (file `voxceleb_resnet34_LM.onnx`,
  unchanged, sha256 `7bb2f06e9df17cdf1ef14ee8a15ab08ed28e8d0ef5054ee135741560df2ec068`).
  Licence: CC BY 4.0. Project: https://github.com/wenet-e2e/wespeaker

## Recitations

The recitations belong to their reciters. They are not covered by this project's licence.

- **Voiceprints** (`app/public/models/voiceprints.json`) are numbers computed from public recitation audio. No audio
  is included. Sources, listed per reciter in `tools/reciters.json`:
  - the audio collection of [manhuw](https://github.com/musa11971/manhuw) by musa11971 (repository under GPL-3.0),
  - per-verse files from [everyayah.com](https://everyayah.com),
  - per-surah files from [mp3quran.net](https://mp3quran.net), whose policy allows any visitor or developer to copy
    its material,
  - per-surah files from [quranicaudio.com](https://quranicaudio.com) (one reciter).
- **Test recordings** (`app/tests/fixtures/phone/`) are 10-second excerpts of those recitations, played on a
  loudspeaker and recorded with a phone microphone. They are in the repository only to test the app. If you hold
  rights on a recitation and want an excerpt removed, open an issue.

## Libraries in the app

- ONNX Runtime Web (Microsoft): MIT
- Lit: BSD-3-Clause
- Capacitor: MIT
- Vite, vite-plugin-pwa, Workbox: MIT

## Fonts

- Inter, Cairo, JetBrains Mono: SIL Open Font License 1.1

## Tools and tests

- NumPy: BSD-3-Clause. ONNX Runtime: MIT. kaldi-native-fbank: Apache-2.0. FFmpeg (called as a program): LGPL/GPL.
- Vitest: MIT. Playwright: Apache-2.0.

## History

The first version of this app used a classifier whose design came from
[manhuw](https://github.com/musa11971/manhuw) (GPL-3.0). That code is no longer in the repository.

## Name and logo

The licence covers the code. It does not give you the right to use the names
"Open Waqf" and "Qari Finder", or their logos, for your own version.
If you publish a changed version where the licence allows it, give it another
name and another icon, and do not suggest that Open Waqf made or approved it.

You may use the names to talk about the apps or to link to them.
