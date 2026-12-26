#!/usr/bin/env node
/**
 * check-android.mjs: proves the Play Store build asks for nothing new and holds no tracker.
 *
 *   npm run check:android          (after `npm run android:build`)
 *   node scripts/check-android.mjs path/to/app.apk
 *
 * Checks the release APK (unsigned is fine: the code is the same):
 *   1. permissions: only the ones listed below. Never INTERNET, so the app could not send
 *      anything even if a library tried. A library update that adds a permission fails here.
 *   2. trackers: no analytics or crash-reporting library inside.
 *   3. size: none of the website-only pictures inside.
 * GitHub runs it on every push (.github/workflows/deploy.yml, job "android").
 */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {unzipSync} from 'fflate';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The release APK is signed (app-release.apk) when android/keystore.properties exists, as on
// your computer, and unsigned (app-release-unsigned.apk) without it, as on GitHub. Check the
// newest one, so an old file left from the other kind of build is never checked by mistake.
const RELEASE_DIR = path.join(ROOT, 'android/app/build/outputs/apk/release');
const APK =
    process.argv[2] ||
    ['app-release.apk', 'app-release-unsigned.apk']
        .map((f) => path.join(RELEASE_DIR, f))
        .filter((f) => fs.existsSync(f))
        .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0] ||
    path.join(RELEASE_DIR, 'app-release-unsigned.apk');
const APP_ID = 'org.openwaqf.qari';
const ALLOWED = new Set([
    // The app listens to recitations: this is its one real permission.
    'android.permission.RECORD_AUDIO',
    'android.permission.MODIFY_AUDIO_SETTINGS',
    // The short vibration when a reciter is found (Capacitor haptics plugin).
    'android.permission.VIBRATE',
    // AndroidX core adds this signature-level permission so the app's own broadcast receivers
    // stay private. It gives no access to anything.
    `${APP_ID}.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`,
]);

/** @type {[string, string[]][]} */
const TRACKERS = [
    ['Firebase Analytics', ['com/google/firebase/analytics']],
    ['Firebase Crashlytics', ['com/google/firebase/crashlytics']],
    ['Google Analytics', ['com/google/android/gms/analytics']],
    ['Sentry', ['io/sentry']],
    ['Amplitude', ['com/amplitude']],
    ['Mixpanel', ['com/mixpanel']],
    ['Segment', ['com/segment/analytics']],
    ['AppsFlyer', ['com/appsflyer']],
    ['Bugsnag', ['com/bugsnag']],
    ['Datadog', ['com/datadog']],
    ['PostHog', ['com/posthog']],
    ['Facebook SDK', ['com/facebook/appevents']],
];

if (!fs.existsSync(APK)) {
    console.error(`✖ No APK at ${path.relative(ROOT, APK)}. Run \`npm run android:build\` first.`);
    process.exit(1);
}

function aapt2() {
    const sdk =
        process.env.ANDROID_HOME ||
        process.env.ANDROID_SDK_ROOT ||
        path.join(process.env.HOME || '', 'Android/Sdk');
    const tools = path.join(sdk, 'build-tools');
    if (!fs.existsSync(tools)) return null;
    const versions = fs.readdirSync(tools).sort((a, b) => a.localeCompare(b, undefined, {numeric: true}));
    const bin = path.join(tools, versions.at(-1) ?? '', 'aapt2');
    return fs.existsSync(bin) ? bin : null;
}

const problems = [];

const tool = aapt2();
if (!tool) {
    problems.push('aapt2 not found (Android SDK build-tools). Set ANDROID_HOME.');
} else {
    const r = spawnSync(tool, ['dump', 'permissions', APK], {encoding: 'utf8'});
    if (r.status !== 0) problems.push(`aapt2 failed: ${r.stderr}`);
    const used = [
        ...(r.stdout || '').matchAll(/uses-permission: name='([^']+)'(?: maxSdkVersion='(\d+)')?/g),
    ];
    for (const [, p, max] of used) {
        if (ALLOWED.has(p)) continue;
        problems.push(
            `permission ${p}${max ? ` (maxSdkVersion ${max})` : ''}: not allowed in the store build`,
        );
    }
    const pkg = /^package: (\S+)/m.exec(r.stdout || '')?.[1];
    if (pkg !== APP_ID) problems.push(`package is ${pkg}, expected ${APP_ID} (is this the release build?)`);
}

// Website-only pictures (browser icons, iPhone start screens, link previews) must not travel in the app:
// build.gradle leaves them out (ignoreAssetsPattern). They were 4 MB of a 27 MB download.
const WEB_ONLY = /^assets\/public\/(pwa\/|og-image)/;
const webOnly = [];
unzipSync(new Uint8Array(fs.readFileSync(APK)), {
    filter: (f) => {
        if (WEB_ONLY.test(f.name)) webOnly.push(f.name);
        return false;
    },
});
// The text under the website must not travel either: it showed for a moment at each start of 0.10.0.
// scripts/strip-website-text.mjs takes it out when Capacitor copies the files.
const page = unzipSync(new Uint8Array(fs.readFileSync(APK)), {filter: (f) => f.name === 'assets/public/index.html'})[
    'assets/public/index.html'
];
if (!page) problems.push('the start page (assets/public/index.html) is missing');
else if (Buffer.from(page).toString('utf8').includes('id="about"')) problems.push('the website text is inside the start page');
if (webOnly.length) problems.push(`${webOnly.length} website-only picture(s) inside, for example ${webOnly[0]}`);

const files = unzipSync(new Uint8Array(fs.readFileSync(APK)), {filter: (f) => f.name.endsWith('.dex')});
const dex = Object.values(files)
    .map((b) => Buffer.from(b).toString('latin1'))
    .join('\n');
// The release is shrunk by R8, which renames most classes, so a tracker's class path is no
// longer readable in the DEX. R8 writes the real names to mapping.txt (with dots): read it too.
const MAPPING = path.join(path.dirname(APK), '../../mapping', path.basename(path.dirname(APK)), 'mapping.txt');
const realNames = fs.existsSync(MAPPING) ? fs.readFileSync(MAPPING, 'latin1').replaceAll('.', '/') : '';
for (const [name, needles] of TRACKERS) {
    if (needles.some((n) => dex.includes(n) || realNames.includes(n))) problems.push(`tracker inside: ${name}`);
}

if (problems.length) {
    console.error(`✖ ${path.relative(ROOT, APK)}:`);
    for (const p of problems) console.error(`   - ${p}`);
    process.exit(1);
}
console.log(
    `✓ ${path.basename(APK)}: no INTERNET, only the expected permissions, no website-only pictures or text, no trackers in ${Object.keys(files).length} code file(s).`,
);
