// Writes one index.html and one web manifest per language, plus the sitemap, from index.template.html.
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {type Lang, LANGS} from '../src/core/langs';
import {manifestPath, ogImage, seo, SITE} from '../src/core/seo';
import {PLAY_URL} from '../src/core/play-link';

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
