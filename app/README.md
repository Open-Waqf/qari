# Qari Finder app

Vite, Lit and TypeScript. The same build is the installable web app and, through Capacitor, the Android app.

## Commands

```bash
npm install
npm run dev              # development server, http://localhost:5173
npm run check            # everything before a commit: typecheck, unit tests, build, browser tests (about 4 minutes)
```

| Command                   | What it does                                                                                   |
|---------------------------|------------------------------------------------------------------------------------------------|
| `npm run build`           | Generates the language pages, type-checks, builds into `dist/`                                 |
| `npm run test:unit`       | Vitest: features parity, decision rule, converter, accuracy on 62 phone recordings and 6 raw ones |
| `npm run test:e2e`        | Playwright on the built app, with a fake microphone (run `npm run build` first): Chromium and Firefox here, WebKit too on GitHub |
| `npm run android:run`     | Builds, installs and opens the test app "Qari Finder Dev" on the plugged-in phone              |
| `npm run android:live`    | Same, but the phone loads from this computer and updates when you save a file                  |
| `npm run android:build`   | Builds the debug and release apps (`android/app/build/outputs/apk/`)                           |
| `npm run check:android`   | Checks the release app: no INTERNET permission, no trackers, no website parts. GitHub runs it on every push |
| `npm run play:screenshots` | After a build: the Google Play screenshots and banner in the eleven store languages, from the real app |
| `npm run play:screenshots -- --og` | After a build: the link preview pictures (`public/og-image*.jpg`), one per language   |
| `npm run android:release` | Builds the signed bundle (.aab) for Google Play                                                |
| `npm run release`         | Releases a new version (see below)                                                             |

Node 24 (`.nvmrc`). A JDK 21 and the Android SDK for the Android commands; the scripts find them in
`$JAVA_HOME`, `~/.jdks`, `$ANDROID_HOME` or `~/Android/Sdk`.

## Run on a phone

1. On the phone: Settings, About phone, tap "Build number" 7 times. Then Developer options, turn on
   "USB debugging".
2. Plug in the cable and tap "Allow" on the phone.
3. `npm run android:run`.

The test app has its own id (`org.openwaqf.qari.dev`) and name, so it installs next to the Play Store app and
never touches its data.

## Release

```bash
npm run release -- --dry-run    # see what would happen, change nothing
npm run release                 # next version (0.1.0 -> 0.2.0); the first release keeps the current version
npm run release -- 1.0.0        # an exact version
```

It checks the repository (on `develop`, nothing uncommitted, not behind GitHub), asks for an optional
"What's new" note, sets the version in `package.json`, `package-lock.json` and `android/app/build.gradle`, runs
`npm run check` and the Android build and check, commits "Release X", tags `vX` and pushes both. If a check fails,
every file is put back and nothing is committed.

The tag makes GitHub run the check again and deploy the website. Pushes to `develop` without a tag only run the
check. The "Release X" commit itself is not checked on its branch push: the tag run checks the same commit, so
each release runs the check once on GitHub, not twice.

Then it builds the signed bundle for Google Play (`npm run android:release`, also usable on its own). Signing reads
`android/keystore.properties` (git-ignored: `storeFile`, `storePassword`, `keyAlias`, `keyPassword`), or the
`QARI_KEYSTORE`, `QARI_KS_PASS`, `QARI_KEY_ALIAS` variables, or asks in the terminal. The script refuses a bundle
signed with another key than the Open Waqf upload key.

## Layout

| Path                                    | What it is                                                              |
|-----------------------------------------|-------------------------------------------------------------------------|
| `src/voice/fbank.ts`                    | Audio features (Kaldi fbank, 80 bins), same numbers as the Python tools |
| `src/voice/embedder.ts`                 | Runs the voice model                                                    |
| `src/voice/voiceprints.ts`              | The reciter list and the rule: a name, "Maybe", "Not sure" or "I do not recognise this voice" |
| `src/voice/listen-session.ts`           | One 10-second listen                                                    |
| `src/voice/voice-worker.ts`             | Runs the model off the main thread; keeps the big files on the device   |
| `src/voice/voice-engine.ts`             | What the interface calls: `load()`, `listen()`, `cancel()`              |
| `src/core/audio-manager.ts`             | Microphone                                                              |
| `src/core/raw-mic.ts`                   | Checks the browser really gave raw sound, asks again if not             |
| `public/processors/resampler-processor.js` | Converts the microphone sound to 16 kHz (sharp filter, any rate)     |
| `src/core/i18n.ts`, `src/core/seo.ts`   | Texts in the eleven languages                                              |
| `src/core/search.ts`                    | Reciter search: one name in Arabic or Latin letters, spellings folded   |
| `src/core/history.ts`                   | Reciters heard this session, each "found" or "maybe" (memory only)      |
| `src/components/ui/reciter-list.ts`     | The reciter list: a sheet from the bottom, pulled down to close, search |
| `src/components/`                       | The screens                                                             |
| `src/components/ui/debug-panel.ts`      | Debug mode: the numbers behind an answer, and "Save what I heard"       |
| `public/models/`                        | `voice.onnx` (the model) and `voiceprints.json` (made by `tools/`)      |
| `tests/fixtures/phone/`                 | Real phone recordings used by the tests                                 |
| `tests/fixtures/phone-raw/`             | Six of them raw at 48 kHz: they pass through the converter in the tests |
| `tests/fixtures/laptop/`                | Three laptop listens: voice over room noise, the room alone, too loud   |
| `store/listing/<language>/`             | Google Play texts (title, short, full), the layout `listing.mjs` reads  |
| `store/release-notes/<version>.txt`     | Google Play "What's new" in eight languages, for `draft-release.mjs`    |

## Things to know

- The icon tools are not installed with the project (they were unused and brought security alerts). When
  `assets/icon-*.png` or `assets/splash.png` change, run them once with `npx`:
  `npx @capacitor/assets generate --android` for the Android icons, `npx pwa-asset-generator` for the website
  pictures in `public/pwa/`.
- The Android app leaves the website's own pictures out (`public/pwa/`, `og-image*.jpg`): see
  `ignoreAssetsPattern` in `android/app/build.gradle`. `npm run check:android` fails if they come back.
- The Android app leaves the text under the website out too: `scripts/strip-website-text.mjs` runs by itself
  after each Capacitor copy. `npm run check:android` fails if the text comes back.
- `index.html`, the `ar/ fr/ es/ it/ id/ ur/ tr/ bn/ fa/ ms/` pages, the manifests and the sitemap are generated by
  `scripts/generate-static.ts` from `index.template.html`. They are not committed.
  Each page carries its own title, description, canonical address, links to the other languages and
  a small block of app data for search engines (name, description, price, Google Play link).
- Under the app, each page carries a text about the app and the names of all reciters
  (`scripts/about-text.ts`, written into the page by `generate-static.ts`). It is for the website only:
  `main.ts` removes it in the Android app, and it is hidden in the installed web app. When the visitor
  picks another language in the settings, `main.ts` reads the text from that language's page and shows
  it in place. A new language needs its block in `about-text.ts`.
- On the website the address follows the app language. The app opens in the saved language, else the
  language of the page, else the browser language (`src/core/i18n.ts`). When that is not the page's
  language (Arabic saved and a link to `/fr/`, or a French browser on `/`), `main.ts` goes to that
  language's page, so the visitor gets the address and the text in their language.
- A new language: add it to `src/core/langs.ts`, `src/core/i18n.ts`, `src/core/seo.ts`,
  `scripts/about-text.ts`, `LANG_PAGES` in `vite.config.ts`, the banner texts in `scripts/play-screenshots.mjs`
  (then `npm run play:screenshots -- --og` for its preview picture), `.gitignore` and the language lists in the
  tests. Bengali, Persian and Malay are on the website and in the app, but the Google Play listing has only the
  first eight languages.
- The service worker precaches the small files. The voice model (13 MB, weights stored at half precision and
  turned back to full precision when it loads) and the WebAssembly runtime (15 MB) are downloaded once by the voice
  worker, which keeps its own copy. A new model gets a new copy and the old one is deleted.
- The site sends both gzipped: about 16 MB travel (12.3 MB model, 3.9 MB runtime), 28 MB once unpacked. The first-use
  message shows the 16 MB (`__DOWNLOAD_BYTES__`, computed in `vite.config.ts`); the progress bar counts the unpacked
  bytes (`__ASSET_BYTES__`), because the browser unpacks while the worker reads.
- The web app downloads the model in the background as soon as the page opens, except on mobile data, a slow
  connection or with data saver on: then it waits until the user presses Listen.
- A listen never waits forever: no sound for 5 seconds, or no answer after 45 seconds, ends it with a message, and
  the microphone is closed.
- The microphone converter must stay sharp (255 points at 48 kHz, cut at 7.5 kHz): the voiceprints are made with
  a studio-grade converter and the model is sensitive to 5 to 8 kHz. `tests/unit/resampler.test.ts` checks the
  filter, `tests/unit/phone-raw.test.ts` checks real recordings. To try the converter on other recordings outside
  a browser, see `runResampler` in `tests/unit/helpers.ts`.
- Never trust the browser to apply the microphone request: `raw-mic.ts` reads what it really applied. Firefox with
  `privacy.resistFingerprinting` ignores the request made in `getUserMedia` (all cleaning on) but accepts the same
  request through `applyConstraints` on the open microphone (tested on Firefox 161, December 2026).
- Debug mode: open the web app with `?debug=1` (for example `https://qari.open-waqf.org/?debug=1`). After each
  listen it shows the three best reciters with their scores, the lead, the loudness, the steadiness and the
  microphone rate, the browser cleaning (and whether the app had to ask twice), and a button that saves the exact sound the voice model was given (16 kHz WAV, 10 seconds or less after an early answer). Use it to
  report or study a wrong answer: the saved file can be scored with `tools/evaluate.py`-style code or replayed as a
  test microphone. Nothing is kept unless the page was opened that way, and nothing is ever sent.
- The page's content security policy allows WebAssembly (`'wasm-unsafe-eval'`) and nothing from other sites.
- Playwright on a Linux that Playwright does not know yet: set `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64`.
- Three browser engines (December 2026). Chromium runs every browser test. Firefox and WebKit (Safari's engine) run
  the interface, the reciter list, the small screens, and a whole listen in which the page's microphone is replaced
  by a recording played through Web Audio (`tests/e2e/listen-browsers.spec.ts`): only Chromium can play a file as
  its fake microphone. WebKit needs system libraries that Ubuntu 26.04 does not have, so it runs on GitHub, or
  here with `WEBKIT=1` on a system that has them. Firefox and WebKit need a sound server to run their audio clock:
  without one the app hears nothing ("No sound from the microphone"). GitHub starts PulseAudio for them.
  Install the browsers once with `npx playwright install chromium firefox webkit`.
- Updates: Dependabot (`.github/dependabot.yml`) opens a few pull requests once a month: Capacitor together, the
  voice model runtime (onnxruntime-web) on its own, the other minor and patch updates together, Gradle, and the
  GitHub Actions. Each runs the full check, accuracy gate included. A runtime update makes every user download the
  voice model and the runtime again (about 16 MB), so take it only when it brings something.
