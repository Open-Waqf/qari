import {expect, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

test.use(fakeMic(fixture('phone/near/Alafasy_128kbps.wav')));

test('listens for about 10 seconds and names the reciter', async ({page}) => {
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#stop-btn')).toBeVisible();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 90_000});
    await expect(page.locator('#status-pill')).toContainText('Reciter found');
    await expect(page.locator('#match-history')).toContainText('Mishary');
    // a sure answer is green in the list, like the ring, with no "Maybe" mark
    const row = page.locator('#match-history li').first();
    await expect(row).toHaveClass(/found/);
    await expect(row).not.toContainText('Maybe');
    expect(await row.evaluate(e => getComputedStyle(e).borderInlineStartColor)).toBe('rgb(16, 185, 129)');
    await expect(page.locator('#listen-btn')).toHaveText(/Listen again/);
    expect(errors).toEqual([]);
});

test('Stop ends the listen and gives no answer', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    await page.locator('#stop-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Ready');
    await page.waitForTimeout(12_000); // longer than a full listen
    await expect(page.locator('#listen-ring')).toContainText('Ready');
    await expect(page.locator('#match-history')).toBeHidden();
});

test('a first visit shows the download progress and says it happens once', async ({page}) => {
    // hold the voice model back for a few seconds, like a slow connection
    await page.route('**/models/voice.onnx', async route => {
        await new Promise(r => setTimeout(r, 4000));
        await route.continue();
    });
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#hint')).toContainText(/First use: downloading the voice model \(\d+ MB\)/);
    // the size that really travels (gzipped, about 16 MB), not the unpacked 28 MB that scared people on mobile data
    const mb = Number((await page.locator('#hint').innerText()).match(/\((\d+) MB\)/)![1]);
    expect(mb).toBeGreaterThanOrEqual(12);
    expect(mb).toBeLessThanOrEqual(20);
    await expect(page.locator('#listen-ring')).toContainText(/\d+ %/);
    // then the listen goes on as usual
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 90_000});
});

test('at rest the app asks for no animation frames, before and after a listen', async ({page}) => {
    await page.addInitScript(() => {
        const w = window as any, real = window.requestAnimationFrame.bind(window);
        w.__frames = 0;
        window.requestAnimationFrame = cb => {
            w.__frames++;
            return real(cb);
        };
    });
    const frames = async () => {
        const count = () => page.evaluate(() => (window as any).__frames);
        const before = await count();
        await page.waitForTimeout(1000);
        return await count() - before;
    };
    await openApp(page, '/', 'en');
    await page.waitForTimeout(1000);
    expect(await frames()).toBeLessThan(5);
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    expect(await frames()).toBeGreaterThan(5); // the glow follows the sound
    await expect(page.locator('#listen-btn')).toBeVisible({timeout: 90_000});
    await page.waitForTimeout(1000);
    expect(await frames()).toBeLessThan(5);
});
