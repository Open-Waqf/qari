// Writes one index.html and one web manifest per language, plus the sitemap, from index.template.html.
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {arabicScript, type Lang, LANGS} from '../src/core/langs';
import {manifestPath, ogImage, seo, SITE} from '../src/core/seo';
import {PLAY_URL} from '../src/core/play-link';
import {ABOUT} from './about-text';

// The app's texts live in a module that reads the browser's language when it loads. Here there is
// no browser, so it gets empty stand-ins; only its dictionary is used.
Object.assign(globalThis, {
    localStorage: {getItem: () => null, setItem: () => undefined},
    location: {pathname: '/'},
    document: {documentElement: {}},
    window: {dispatchEvent: () => true},
});
const {translations} = await import('../src/core/i18n');
const reciters: {en: string; ar: string}[] = JSON.parse(
    readFileSync(resolve(process.cwd(), 'public/models/voiceprints.json'), 'utf-8'),
).reciters;

const root = resolve(process.cwd());
const template = readFileSync(resolve(root, 'index.template.html'), 'utf-8');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function write(file: string, content: string) {
    const out = resolve(root, file);
    mkdirSync(dirname(out), {recursive: true});
    writeFileSync(out, content, 'utf-8');
}

const hreflang = [
    ...LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE.origin}${seo(l).path}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE.origin}/">`,
].join('\n    ');

// What the app is, as schema.org data in the page's own language. "<" is escaped so no text
// can close the script tag.
function jsonLd(lang: Lang) {
    const s = seo(lang);
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: s.appName,
        url: SITE.origin + s.path,
        description: s.description,
        inLanguage: lang,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web, Android',
        isAccessibleForFree: true,
        offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        installUrl: PLAY_URL,
        publisher: {'@type': 'Organization', name: 'Open Waqf', url: 'https://open-waqf.org/'},
    }).replace(/</g, '\\u003c');
}

// The text under the app (see about-text.ts), ending with every reciter's name in Latin and Arabic
// letters. Languages written in Arabic letters show the Arabic name first, as the app does.
function about(lang: Lang) {
    const a = ABOUT[lang];
    const t = translations[lang];
    const fill = (text: string) => esc(text)
        .replace(/\{listen\}/g, esc(t.listenBtn))
        .replace(/\{notInList\}/g, esc(t.notInList))
        .replace(/\{hearMore\}/g, esc(t.hearMore))
        .replace(/\{n\}/g, String(reciters.length));
    const names = reciters.map(r => arabicScript(lang)
        ? `<li>${esc(r.ar)}<span dir="ltr" lang="en">${esc(r.en)}</span></li>`
        : `<li>${esc(r.en)}<span dir="rtl" lang="ar">${esc(r.ar)}</span></li>`).join('');
    return `<section id="about" class="about" lang="${lang}">
    <hr>
    <h2>${fill(a.heading)}</h2>
    <p>${fill(a.intro)}</p>
    <h3>${fill(a.how)}</h3>
    <ol>${a.steps.map(s => `<li><div>${fill(s)}</div></li>`).join('')}</ol>
    <h3>${esc(t.privacyTitle)}</h3>
    <p>${esc(t.privacyDesc)} ${fill(a.noAccount)}</p>
    <h3>${fill(a.sure)}</h3>
    <p>${fill(a.sureText)}</p>
    <h3>${fill(a.questions)}</h3>
    <dl>${a.qa.map(([q, r]) => `<dt>${fill(q)}</dt><dd>${fill(r)}</dd>`).join('')}</dl>
    <h3>${fill(a.list)}</h3>
    <ul class="names">${names}</ul>
    <p class="about-links">
        <a href="${PLAY_URL}" target="_blank" rel="noopener">${esc(t.getOnPlay)}</a>
        <a href="https://github.com/Open-Waqf/qari/blob/develop/PRIVACY.md" target="_blank" rel="noopener">${esc(t.privacy)}</a>
        <a href="https://github.com/Open-Waqf/qari" target="_blank" rel="noopener">${esc(t.source)}</a>
        <a href="https://open-waqf.org/" target="_blank" rel="noopener">Open Waqf</a>
    </p>
</section>`;
}

function renderIndex(lang: Lang) {
    const s = seo(lang);
    const values: Record<string, string> = {
        __LANG__: s.lang,
        __DIR__: s.dir,
        __TITLE__: esc(s.title),
        __DESC__: esc(s.description),
        __CANON__: SITE.origin + s.path,
        __HREFLANG__: hreflang,
        __OG_URL__: SITE.origin + s.path,
        __OG_TITLE__: esc(s.shortTitle),
        __OG_DESC__: esc(s.description),
        __OG_IMAGE__: ogImage(lang),
        __TW_TITLE__: esc(s.shortTitle),
        __TW_DESC__: esc(s.description),
        __MANIFEST__: manifestPath(lang),
        __JSONLD__: jsonLd(lang),
        __ABOUT__: about(lang),
    };
    return Object.entries(values).reduce((out, [k, v]) => out.split(k).join(v), template);
}

function renderManifest(lang: Lang) {
    const s = seo(lang);
    return {
        lang: s.lang,
        dir: s.dir,
        name: s.appName,
        short_name: s.shortName,
        description: s.description,
        start_url: s.path,
        scope: '/',
        display: 'standalone',
        theme_color: '#0077ff',
        background_color: '#02040a',
        icons: [
            {src: '/pwa/icon-192x192.png', sizes: '192x192', type: 'image/png'},
            {src: '/pwa/icon-512x512.png', sizes: '512x512', type: 'image/png'},
            {src: '/pwa/manifest-icon-512.maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
        ],
    };
}

// Each page of the sitemap names all its language versions, as the pages themselves do.
const alternates = [
    ...LANGS.map(l => `        <xhtml:link rel="alternate" hreflang="${l}" href="${SITE.origin}${seo(l).path}"/>`),
    `        <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}/"/>`,
].join('\n');

for (const lang of LANGS) {
    write(lang === 'en' ? 'index.html' : `${lang}/index.html`, renderIndex(lang));
    write(`public${manifestPath(lang)}`, JSON.stringify(renderManifest(lang), null, 2));
}
write('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => `    <url>\n        <loc>${SITE.origin}${seo(l).path}</loc>\n${alternates}\n    </url>`).join('\n')}
</urlset>
`);
console.log(`Generated pages and manifests for: ${LANGS.join(', ')}`);
