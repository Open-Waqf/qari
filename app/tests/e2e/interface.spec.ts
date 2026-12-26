import {expect, test} from '@playwright/test';
import {openApp} from './helpers';

test('first visit shows the welcome screen once', async ({page}) => {
    await page.goto('/');
    await expect(page.locator('onboarding-modal')).toContainText('never leaves');
    await page.locator('onboarding-modal button').click();
    await expect(page.locator('onboarding-modal')).toBeHidden();
    await page.reload();
    await expect(page.locator('#listen-btn')).toBeVisible();
    await expect(page.locator('onboarding-modal')).toBeHidden();
});

for (const [path, lang, dir, listen] of [
    ['/', 'en', 'ltr', 'Listen'],
    ['/ar/', 'ar', 'rtl', 'استمع'],
    ['/fr/', 'fr', 'ltr', 'Écouter'],
    ['/es/', 'es', 'ltr', 'Escuchar'],
    ['/it/', 'it', 'ltr', 'Ascolta'],
    ['/id/', 'id', 'ltr', 'Dengarkan'],
    ['/ur/', 'ur', 'rtl', 'سنیں'],
    ['/tr/', 'tr', 'ltr', 'Dinle'],
    ['/bn/', 'bn', 'ltr', 'শুনুন'],
    ['/fa/', 'fa', 'rtl', 'گوش بده'],
    ['/ms/', 'ms', 'ltr', 'Dengar'],
] as const) {
    test(`page ${path} opens in ${lang}`, async ({browser}) => {
        // "/" follows the browser language; a language page wins over the browser language
        const context = await browser.newContext({locale: path === '/' ? 'en-GB' : 'de-DE'});
        const page = await context.newPage();
        const errors = await openApp(page, path);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.locator('html')).toHaveAttribute('dir', dir);
        await expect(page.locator('#listen-btn')).toHaveText(listen);
        expect(errors).toEqual([]);
        await context.close();
    });
}

test('the Arabic page is centred and does not scroll sideways', async ({page}) => {
    await openApp(page, '/ar/');
    await expect(page.locator('#listen-btn')).toHaveText('استمع');
    const box = (await page.locator('#listen-ring').boundingBox())!;
    const width = page.viewportSize()!.width;
    expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThan(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

test('the two words of the title do not join in Arabic script: the first word keeps its last letter whole', async ({page}) => {
    // without the zero-width non-joiner the browser draws "قاریـ" and "قارئـ", as if the word went on
    await openApp(page, '/ur/');
    await expect(page.locator('.logo-title')).toHaveText('قاری\u200cفائنڈر');
    await openApp(page, '/ar/');
    await expect(page.locator('.logo-title')).toHaveText('قارئ\u200cفايندر');
    await openApp(page, '/', 'en');
    await expect(page.locator('.logo-title')).toHaveText('QariFinder');
});

test('"/" follows the browser language on a first visit', async ({browser}) => {
    const context = await browser.newContext({locale: 'fr-FR'});
    const page = await context.newPage();
    await openApp(page, '/');
    await expect(page.locator('#listen-btn')).toHaveText('Écouter');
    await context.close();
});

test('"/" opens in Indonesian when the phone gives the old code "in"', async ({browser}) => {
    const context = await browser.newContext({locale: 'in-ID'});
    const page = await context.newPage();
    await openApp(page, '/');
    await expect(page.locator('#listen-btn')).toHaveText('Dengarkan');
    await context.close();
});

test('the language picker switches the language and remembers it', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#lang-select').selectOption('ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('#listen-btn')).toHaveText('استمع');
    await expect(page).toHaveURL(/\/ar\/$/);
    expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('ar');
});

test('the tab title follows the language picked, without loading the page again', async ({page}) => {
    await openApp(page, '/', 'en');
    await expect(page).toHaveTitle('Qari Finder: who is reciting the Quran?');
    await page.locator('#lang-select').selectOption('ar');
    await expect(page).toHaveTitle('قارئ فايندر: من يتلو القرآن؟');
    await page.locator('#lang-select').selectOption('fr');
    await expect(page).toHaveTitle('Qari Finder : qui récite le Coran ?');
});

test('the reciter list shows every reciter the app knows', async ({page}) => {
    await openApp(page, '/', 'en');
    await expect(page.locator('#reciters-btn')).toContainText('(150)');
    await page.locator('#reciters-btn').click();
    const list = page.locator('reciter-list');
    await expect(list.locator('li')).toHaveCount(150);
    await expect(list).toContainText('Mishary');
    await page.keyboard.press('Escape');
    await expect(list.locator('dialog')).toBeHidden();
});

test('the page can be zoomed (no zoom lock)', async ({page}) => {
    await page.goto('/');
    const viewport = await page.locator('meta[name=viewport]').getAttribute('content');
    expect(viewport).not.toMatch(/user-scalable|maximum-scale/);
});

test('nothing is sent to another server', async ({page}) => {
    const foreign: string[] = [];
    page.on('request', r => !r.url().startsWith('http://localhost:4174') && !r.url().startsWith('data:') && !r.url().startsWith('blob:') && foreign.push(r.url()));
    await openApp(page, '/', 'en');
    await expect(page.locator('#reciters-btn')).toContainText('(150)');
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
});

test('the privacy policy and the source code are one tap away, in every language', async ({page}) => {
    for (const [lang, path, privacy] of [['en', '/', 'Privacy'], ['ar', '/ar/', 'الخصوصية'], ['fr', '/fr/', 'Confidentialité']]) {
        await openApp(page, path, lang);
        await expect(page.locator('#privacy-link')).toHaveText(privacy);
        await expect(page.locator('#privacy-link')).toHaveAttribute('href', 'https://github.com/Open-Waqf/qari/blob/develop/PRIVACY.md');
        await expect(page.locator('#source-link')).toHaveAttribute('href', 'https://github.com/Open-Waqf/qari');
    }
});

test('the website links to the app on Google Play, but not on an iPhone', async ({browser}) => {
    const PLAY = 'https://play.google.com/store/apps/details?id=org.openwaqf.qari';
    const web = await browser.newContext();
    const page = await web.newPage();
    await openApp(page, '/');
    await expect(page.locator('#play-link')).toHaveAttribute('href', PLAY);
    await web.close();

    const iphone = await browser.newContext({
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    });
    const onIphone = await iphone.newPage();
    await openApp(onIphone, '/');
    await expect(onIphone.locator('#source-link')).toBeVisible();
    await expect(onIphone.locator('#play-link')).toHaveCount(0);
    await iphone.close();
});

// What a search engine reads. Each language page says what the app is, in its own language, and the
// sitemap names every language version of every page.
for (const [path, lang, name, words] of [
    ['/', 'en', 'Qari Finder', /Find a Quran reciter by voice/],
    ['/ar/', 'ar', 'قارئ فايندر', /معرفة اسم القارئ من صوته/],
    ['/tr/', 'tr', 'Qari Finder', /Kur'an/],
] as const) {
    test(`page ${path} tells search engines what the app is, in ${lang}`, async ({request}) => {
        const html = await (await request.get(path)).text();
        const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
        expect(data['@type']).toBe('SoftwareApplication');
        expect(data.name).toBe(name);
        expect(data.inLanguage).toBe(lang);
        expect(data.url).toBe(`https://qari.open-waqf.org${path}`);
        expect(data.description).toMatch(words);
        expect(data.installUrl).toContain('id=org.openwaqf.qari');
    });
}

test('the sitemap lists the eleven language pages and links them to each other', async ({request}) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    for (const lang of ['ar', 'fr', 'es', 'it', 'id', 'ur', 'tr', 'bn', 'fa', 'ms']) {
        expect(xml).toContain(`<loc>https://qari.open-waqf.org/${lang}/</loc>`);
        expect(xml.split(`hreflang="${lang}" href="https://qari.open-waqf.org/${lang}/"`).length - 1).toBe(11);
    }
    expect(xml).toContain('<loc>https://qari.open-waqf.org/</loc>');
});

// The text under the app: in the page itself, so it is there before any script runs.
for (const [path, lang, heading, name] of [
    ['/', 'en', 'Find a Quran reciter by voice', 'Mishary Rashid Alafasy'],
    ['/ar/', 'ar', 'اعرف اسم القارئ من صوته', 'مشاري راشد العفاسي'],
    ['/ur/', 'ur', 'آواز سے قرآن کے قاری کو پہچانیں', 'مشاري راشد العفاسي'],
    ['/fa/', 'fa', 'قاری قرآن را از صدایش بشناسید', 'مشاري راشد العفاسي'],
    ['/bn/', 'bn', 'কণ্ঠ শুনে কুরআনের কারি খুঁজে নিন', 'Mishary Rashid Alafasy'],
] as const) {
    test(`page ${path} carries the text about the app and the 150 reciters, in ${lang}`, async ({request}) => {
        const html = await (await request.get(path)).text();
        const about = html.slice(html.indexOf('<section id="about"'), html.indexOf('</section>'));
        expect(about).toContain(`lang="${lang}"`);
        expect(about).toContain(`<h2>${heading}</h2>`);
        expect(about).toContain(name);
        expect(about.split('<li>').length - 1).toBe(150 + 3); // the reciters and the three steps
        expect(about).not.toMatch(/\{\w+\}/); // every placeholder was filled
    });
}

// Leaving a page while it loads makes Firefox log the fonts it stopped fetching. Not a fault of the page.
const withoutStoppedFonts = (errors: string[]) => errors.filter(e => !e.includes('downloadable font: download failed'));

test('a saved language moves the visitor to that language\'s page, where the text shows', async ({page}) => {
    // chose Arabic before, then follows a link to the French page
    const errors = await openApp(page, '/fr/?debug=1#top', 'ar');
    await expect(page).toHaveURL(/\/ar\/\?debug=1#top$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('#about').getByRole('heading', {level: 2})).toHaveText('اعرف اسم القارئ من صوته');
    // a page in the saved language stays where it is
    await page.goto('/ar/');
    await expect(page).toHaveURL(/\/ar\/$/);
    expect(withoutStoppedFonts(errors)).toEqual([]);
});

test('the main address goes to the page of the browser language', async ({browser}) => {
    const context = await browser.newContext({locale: 'fr-FR'});
    const page = await context.newPage();
    const errors = await openApp(page, '/');
    await expect(page).toHaveURL(/\/fr\/$/);
    await expect(page.locator('#about').getByRole('heading', {level: 2})).toBeVisible();
    await expect(page.locator('#about')).toHaveAttribute('lang', 'fr');
    // English chosen in the settings wins over the browser language from then on
    await page.locator('#lang-select').selectOption('en');
    await page.goto('/');
    await expect(page).toHaveURL(/:\d+\/$/);
    await expect(page.locator('#about')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#about')).toBeVisible();
    expect(withoutStoppedFonts(errors)).toEqual([]);
    await context.close();
});

test('the text under the app follows the language picked in the settings', async ({page}) => {
    await openApp(page, '/');
    const about = page.locator('#about');
    await expect(about.getByRole('heading', {level: 2})).toHaveText('Find a Quran reciter by voice');
    // it starts below the first screen: the app screen itself is as before
    const top = await about.evaluate(el => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(page.viewportSize()!.height - 1);
    // the app switches to Arabic in place, and the text under it becomes the Arabic one, with no reload
    await page.evaluate(() => { (window as any).__same = true; });
    await page.locator('#lang-select').selectOption('ar');
    await expect(about.getByRole('heading', {level: 2})).toHaveText('اعرف اسم القارئ من صوته');
    await expect(about).toHaveAttribute('lang', 'ar');
    await expect(about).toBeVisible();
    expect(await about.locator('li').count()).toBe(150 + 3);
    expect(await page.evaluate(() => (window as any).__same)).toBe(true);
    // and back to English
    await page.locator('#lang-select').selectOption('en');
    await expect(about.getByRole('heading', {level: 2})).toHaveText('Find a Quran reciter by voice');
    // a text that cannot be read hides: never a text in another language than the app
    await page.route('**/fr/', route => route.abort());
    await page.locator('#lang-select').selectOption('fr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(about).toBeHidden();
});

test('while the app is still loading, the text under it stays below the first screen', async ({page}) => {
    // the app's code never arrives: this is the page as it looks before the app starts
    await page.route('**/assets/main-*.js', () => undefined);
    await page.goto('/', {waitUntil: 'commit'});
    const about = page.locator('#about');
    await expect(about.getByRole('heading', {level: 2})).toHaveText('Find a Quran reciter by voice');
    const top = await about.evaluate(el => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(page.viewportSize()!.height - 1);
});

test('the Listen button does not move when the reciter list arrives', async ({page}) => {
    let send = () => {};
    const held = new Promise<void>(r => send = r);
    await page.route('**/models/voiceprints.json', async route => {
        await held;
        await route.continue();
    });
    await page.addInitScript(() => localStorage.setItem('qari_has_onboarded', 'true'));
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#listen-btn')).toBeVisible();
    await expect(page.locator('#reciters-btn')).toBeHidden();
    const before = await page.locator('#listen-btn').boundingBox();
    send();
    await expect(page.locator('#reciters-btn')).toContainText('150');
    await expect(page.locator('#reciters-btn')).toBeVisible();
    expect(await page.locator('#listen-btn').boundingBox()).toEqual(before);
});
