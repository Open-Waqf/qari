import {expect, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

test.use(fakeMic(fixture('phone/near/Alafasy_128kbps.wav')));

// A clear recitation of a known reciter, with the bar for a full name raised out of reach:
// the best reciter is under the bar but far ahead of the second, which is the "maybe" case.
test('a near miss far ahead of the others shows the name as a guess, never as found', async ({page}) => {
    await page.route('**/models/voiceprints.json', async route => {
        const res = await route.fetch();
        await route.fulfill({response: res, json: {...await res.json(), threshold: 0.99}});
    });
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 90_000});
    await expect(page.locator('#listen-ring')).toContainText('Maybe, not sure');
    await expect(page.locator('#status-pill')).toContainText('Maybe, not sure');
    await expect(page.locator('#status-pill')).not.toContainText('Reciter found');
    await expect(page.locator('#hint')).toContainText('Move closer');
    // a guess can be checked and shared too, but the shared text says it is a guess
    await expect(page.locator('#hear-more')).toHaveAttribute('href', 'https://www.mp3quran.net/eng/afs');
    await page.evaluate(() => {
        (window as any).__shared = null;
        Object.defineProperty(navigator, 'share', {value: async (d: ShareData) => (window as any).__shared = d});
    });
    await page.locator('#share-btn').click();
    expect((await page.evaluate(() => (window as any).__shared)).text).toBe('Maybe Mishary Rashid Alafasy? Asked Qari Finder');
    // a guess goes into the list heard this session, but in amber and marked "Maybe", never green
    // the list holds guesses too, so its title says "heard", not "found"
    await expect(page.locator('#match-history')).toContainText('Heard this session');
    const row = page.locator('#match-history li');
    await expect(row).toHaveCount(1);
    await expect(row).toContainText('Mishary');
    await expect(row).toContainText('Maybe');
    await expect(row).toHaveClass(/maybe/);
    expect(await row.evaluate(e => getComputedStyle(e).borderInlineStartColor)).toBe('rgb(255, 170, 0)');
    expect(errors).toEqual([]);
});
