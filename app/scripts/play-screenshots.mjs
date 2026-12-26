#!/usr/bin/env node
/**
 * play-screenshots.mjs: the Google Play pictures, in every language, from the real app.
 *
 *   npm run build && npm run play:screenshots            -> ~/Downloads/Apps/qari-release/pictures/
 *   npm run play:screenshots -- /some/folder
 *   npm run play:screenshots -- --og                     -> the link preview pictures in public/
 *                                                           (og-image.jpg for English, og-image-<lang>.jpg)
 *
 * Writes, for each language (en, ar, fr, es, it, id, ur, tr, bn, fa, ms):
 *   screenshots/<lang>-1-home.png, -2-listening.png, -3-found.png, -4-reciters.png   1080 x 2160
 *   feature-graphic-<lang>.png                                                       1024 x 500
 * and once: icon-512.png (the store icon).
 *
 * The screenshots are the production build (dist/) opened in Chromium at a phone size
 * (400 x 800 CSS pixels, drawn at 2.7x). Nothing is faked: Chromium plays a real phone recording
 * of a recitation as the microphone, and the app listens and names the reciter by itself.
 */
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OG = process.argv.includes('--og');
const OUT = path.resolve(process.argv.slice(2).find(a => !a.startsWith('--')) || path.join(os.homedir(), 'Downloads/Apps/qari-release/pictures'));
const PORT = 5188;
const BASE = `http://localhost:${PORT}`;
// The Google Play listing and the website have the same languages.
const LANGS = ['en', 'ar', 'fr', 'es', 'it', 'id', 'ur', 'tr', 'bn', 'fa', 'ms'];
const PHONE = {width: 400, height: 800, scale: 2.7}; // 1080 x 2160, the tallest shape Google Play accepts
const BANNER = {width: 1024, height: 500};
const OG_SIZE = {width: 1200, height: 630}; // what link previews (WhatsApp, X, Facebook) expect
const MIC = path.join(ROOT, 'tests/fixtures/phone/near/Alafasy_128kbps.wav');

const BANNER_TEXT = {
    en: {title: 'Qari Finder', tagline: 'Who is reciting?', sub: 'Free. Offline. Nothing leaves your phone.'},
    ar: {title: 'قارئ فايندر', tagline: 'من القارئ؟', sub: 'مجاني. بلا إنترنت. لا شيء يغادر هاتفك.'},
    fr: {title: 'Qari Finder', tagline: 'Qui récite ?', sub: 'Gratuit. Hors ligne. Rien ne quitte votre téléphone.'},
    es: {title: 'Qari Finder', tagline: '¿Quién recita?', sub: 'Gratis. Sin conexión. Nada sale de tu teléfono.'},
    it: {title: 'Qari Finder', tagline: 'Chi recita?', sub: 'Gratis. Offline. Niente lascia il tuo telefono.'},
    id: {title: 'Qari Finder', tagline: 'Siapa yang membaca?', sub: 'Gratis. Tanpa internet. Tidak ada yang keluar dari ponsel Anda.'},
    ur: {title: 'قاری فائنڈر', tagline: 'کون تلاوت کر رہا ہے؟', sub: 'مفت۔ انٹرنیٹ کے بغیر۔ کچھ بھی آپ کے فون سے باہر نہیں جاتا۔'},
    tr: {title: 'Qari Finder', tagline: 'Kim okuyor?', sub: 'Ücretsiz. İnternetsiz. Hiçbir şey telefonunuzdan çıkmaz.'},
    bn: {title: 'Qari Finder', tagline: 'কে তিলাওয়াত করছেন?', sub: 'বিনামূল্যে। ইন্টারনেট ছাড়া। কিছুই আপনার ফোনের বাইরে যায় না।'},
    fa: {title: 'قاری فایندر', tagline: 'چه کسی تلاوت می‌کند؟', sub: 'رایگان. بدون اینترنت. چیزی از گوشی شما بیرون نمی‌رود.'},
    ms: {title: 'Qari Finder', tagline: 'Siapa yang membaca?', sub: 'Percuma. Tanpa internet. Tiada apa-apa keluar dari telefon anda.'},
};

if (!fs.existsSync(path.join(ROOT, 'dist/index.html'))) {
    console.error('No dist/ folder. Run "npm run build" first.');
    process.exit(1);
}
if (!OG) fs.mkdirSync(path.join(OUT, 'screenshots'), {recursive: true});

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {cwd: ROOT, stdio: 'ignore', detached: true});
const stopServer = () => {
    try {
        process.kill(-server.pid);
    } catch { /* already gone */ }
};
process.on('exit', stopServer);

async function waitForServer() {
    for (let i = 0; i < 60; i++) {
        try {
            if ((await fetch(BASE)).ok) return;
        } catch { /* not up yet */ }
        await new Promise(r => setTimeout(r, 250));
    }
    throw new Error(`The preview server did not start on port ${PORT}`);
}

async function screenshots(browser, lang) {
    const context = await browser.newContext({
        viewport: {width: PHONE.width, height: PHONE.height},
        deviceScaleFactor: PHONE.scale,
        permissions: ['microphone'],
        serviceWorkers: 'block',
    });
    const page = await context.newPage();
    await page.addInitScript(l => {
        localStorage.setItem('qari_has_onboarded', 'true');
        localStorage.setItem('lang', l);
    }, lang);
    const shot = name => page.screenshot({path: path.join(OUT, 'screenshots', `${lang}-${name}.png`)});

    await page.goto(BASE + (lang === 'en' ? '/' : `/${lang}/`));
    await page.locator('#listen-btn').waitFor();
    // The website's Google Play link has no place in pictures of the Play app, and the version number would soon be old.
    await page.addStyleTag({content: '#play-link-item, #version { display: none !important; }'});
    await page.evaluate(() => document.fonts.ready);
    await shot('1-home');

    await page.locator('#listen-btn').click();
    await page.locator('#stop-btn').waitFor({timeout: 90_000}); // the first listen also loads the voice model
    await page.waitForTimeout(4500);
    await shot('2-listening');

    await page.locator('#match-history').waitFor({timeout: 90_000});
    await page.locator('#listen-btn').waitFor();
    await page.waitForTimeout(800); // let the result animation settle
    await shot('3-found');

    await page.locator('#reciters-btn').click();
    await page.waitForTimeout(600);
    await shot('4-reciters');
    await context.close();
}

async function banner(browser, lang, size = BANNER, file = path.join(OUT, `feature-graphic-${lang}.png`)) {
    const t = BANNER_TEXT[lang];
    const context = await browser.newContext({viewport: size, deviceScaleFactor: 1, bypassCSP: true, serviceWorkers: 'block'});
    const page = await context.newPage();
    await page.addInitScript(l => {
        localStorage.setItem('qari_has_onboarded', 'true');
        localStorage.setItem('lang', l);
    }, lang);
    // Opened on the app's own page so the banner uses the app's fonts and colours.
    await page.goto(BASE + (lang === 'en' ? '/' : `/${lang}/`));
    await page.evaluate(({t, rtl}) => {
        document.body.innerHTML = `
            <div class="banner" dir="${rtl ? 'rtl' : 'ltr'}">
                <div class="glow"></div>
                <img src="/pwa/icon-512x512.png" alt="">
                <div class="text"><h1>${t.title}</h1><h2>${t.tagline}</h2><p>${t.sub}</p></div>
            </div>`;
        const style = document.createElement('style');
        style.textContent = `
            html, body { margin: 0; overflow: hidden; background: var(--bg-dark); }
            .banner { position: relative; width: 100vw; height: 100vh; display: flex; align-items: center; gap: 56px;
                      padding: 0 80px; box-sizing: border-box; color: var(--text-main); overflow: hidden; }
            .glow { position: absolute; inset: 0;
                    background: radial-gradient(circle at 20% 50%, rgba(0, 119, 255, 0.35), transparent 55%),
                                radial-gradient(circle at 85% 20%, rgba(112, 0, 255, 0.28), transparent 50%); }
            [dir=rtl] .glow { transform: scaleX(-1); }
            img { position: relative; width: 240px; height: 240px; border-radius: 54px; box-shadow: 0 20px 60px rgba(0, 119, 255, 0.45); }
            .text { position: relative; }
            h1 { margin: 0; font-size: 68px; line-height: 1.1; font-weight: 800; }
            h2 { margin: 10px 0 0; font-size: 40px; font-weight: 600; color: #7ab8ff; }
            p { margin: 22px 0 0; font-size: 22px; white-space: nowrap; color: var(--text-dim); }`;
        document.head.append(style);
    }, {t, rtl: ['ar', 'ur', 'fa'].includes(lang)});
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.banner img').evaluate(img => img.decode());
    // A long translation gets smaller letters instead of running off the picture.
    await page.locator('.banner p').evaluate(p => {
        const edge = 40;
        const fits = () => {
            const r = document.createRange();
            r.selectNodeContents(p);
            const b = r.getBoundingClientRect();
            return b.left >= edge && b.right <= innerWidth - edge;
        };
        for (let size = 22; size > 14 && !fits(); size--) p.style.fontSize = `${size - 1}px`;
        if (!fits()) throw new Error(`The banner text is too long: ${p.textContent}`);
    });
    await page.screenshot(file.endsWith('.jpg') ? {path: file, type: 'jpeg', quality: 88} : {path: file});
    await context.close();
}

try {
    await waitForServer();
    const browser = await chromium.launch({
        args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${MIC}`],
    });
    for (const lang of LANGS) {
        if (OG) {
            await banner(browser, lang, OG_SIZE, path.join(ROOT, 'public', lang === 'en' ? 'og-image.jpg' : `og-image-${lang}.jpg`));
        } else {
            await screenshots(browser, lang);
            await banner(browser, lang);
        }
        console.log(`✓ ${lang}`);
    }
    await browser.close();
    if (OG) {
        console.log('Saved in public/. Run "npm run build" again so the site gets them.');
    } else {
        fs.copyFileSync(path.join(ROOT, 'public/pwa/icon-512x512.png'), path.join(OUT, 'icon-512.png'));
        console.log(`Saved in ${OUT}`);
    }
} finally {
    stopServer();
}
