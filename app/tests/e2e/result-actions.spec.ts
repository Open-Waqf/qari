import {expect, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

test.use({
    ...fakeMic(fixture('phone/near/Yasser_Ad-Dussary_128kbps.wav')),
    permissions: ['microphone', 'clipboard-read', 'clipboard-write'],
});

test('after a name: "Hear more" opens his mp3quran page, "Share" gives the name and the app link', async ({page}) => {
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Yasser', {timeout: 90_000});

    const more = page.locator('#hear-more');
    await expect(more).toHaveText('Hear more');
    await expect(more).toHaveAttribute('href', 'https://www.mp3quran.net/eng/yasser');
    await expect(more).toHaveAttribute('target', '_blank');

    // Chromium here has no share menu, so the text is copied
    await page.evaluate(() => Object.defineProperty(navigator, 'share', {value: undefined}));
    await page.locator('#share-btn').click();
    await expect(page.locator('#share-btn')).toHaveText('Copied');
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe('I just heard Yasser Ad-Dossari, found with Qari Finder https://qari.open-waqf.org/');
    await expect(page.locator('#share-btn')).toHaveText('Share', {timeout: 5000});
    expect(errors).toEqual([]);
});

test('in Arabic the page is the Arabic one, and the shared link is the Arabic app page', async ({page}) => {
    await openApp(page, '/', 'ar');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#result-actions')).toBeVisible({timeout: 90_000});
    await expect(page.locator('#hear-more')).toHaveAttribute('href', 'https://www.mp3quran.net/ar/yasser');
    await page.evaluate(() => Object.defineProperty(navigator, 'share', {value: undefined}));
    await page.locator('#share-btn').click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('سمعت الآن ياسر الدوسري، عرفته عبر تطبيق قارئ فايندر https://qari.open-waqf.org/ar/');
});

test('"Hear more" opens the page in the app language when mp3quran.net has one, else the English page', async ({page}) => {
    for (const [lang, href] of [['tr', 'https://www.mp3quran.net/tr/yasser'], ['ur', 'https://www.mp3quran.net/ur/yasser'], ['it', 'https://www.mp3quran.net/eng/yasser'],
        ['bn', 'https://www.mp3quran.net/bn/yasser'], ['ms', 'https://www.mp3quran.net/eng/yasser']]) {
        await openApp(page, '/', lang);
        await page.locator('#listen-btn').click();
        await expect(page.locator('#hear-more')).toHaveAttribute('href', href, {timeout: 90_000});
    }
});

test('the phone share menu gets the text and the link when there is one', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.evaluate(() => {
        (window as any).__shared = null;
        Object.defineProperty(navigator, 'share', {value: async (d: ShareData) => (window as any).__shared = d});
    });
    await page.locator('#listen-btn').click();
    await page.locator('#share-btn').click({timeout: 90_000});
    expect(await page.evaluate(() => (window as any).__shared)).toEqual({
        text: 'I just heard Yasser Ad-Dossari, found with Qari Finder', url: 'https://qari.open-waqf.org/',
    });
    await expect(page.locator('#share-btn')).toHaveText('Share'); // nothing was copied
});
