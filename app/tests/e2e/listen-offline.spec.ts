import {expect, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

test.use(fakeMic(fixture('phone/near/Alafasy_128kbps.wav')));

test('a first use without internet says the download failed, and a retry works', async ({page}) => {
    await page.route('**/models/voice.onnx', r => r.abort('internetdisconnected'));
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Download failed', {timeout: 60_000});
    await expect(page.locator('#hint')).toContainText('Connect to the internet');
    await page.unroute('**/models/voice.onnx');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 120_000});
});

test('with data saver on, the voice model is not downloaded before Listen is pressed', async ({page}) => {
    const fetched: string[] = [];
    page.on('request', r => r.url().includes('voice.onnx') && fetched.push(r.url()));
    await page.addInitScript(() => Object.defineProperty(navigator, 'connection', {value: {saveData: true}, configurable: true}));
    await openApp(page, '/', 'en');
    await page.waitForTimeout(3000);
    expect(fetched).toEqual([]);
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 120_000});
    expect(fetched.length).toBeGreaterThan(0);
});
