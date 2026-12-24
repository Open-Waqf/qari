import {expect, type Page, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

test.use(fakeMic(fixture('phone/near/Alafasy_128kbps.wav')));

/** Counts every microphone the page opens. `failAfter`: microphone requests after that many are refused. */
async function watchMics(page: Page, failAfter = 1000) {
    await page.addInitScript(n => {
        const w = window as any;
        w.__mics = [];
        const real = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async c => {
            if (w.__mics.length >= n) throw new DOMException('device gone', 'NotFoundError');
            const s = await real(c);
            w.__mics.push(s);
            return s;
        };
    }, failAfter);
}

const openMics = (page: Page) => page.evaluate(() =>
    (window as any).__mics.filter((s: MediaStream) => s.getTracks().some(t => t.readyState === 'live')).length);

/** Earbuds or a Bluetooth headset connect: the browser fires 'devicechange'. */
const deviceChange = (page: Page) => page.evaluate(() => navigator.mediaDevices.dispatchEvent(new Event('devicechange')));

test('Stop right after a sound device change leaves no microphone open', async ({page}) => {
    await watchMics(page);
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    await deviceChange(page);
    await page.locator('#stop-btn').click(); // inside the half second before the microphone reopens
    await expect(page.locator('#listen-ring')).toContainText('Ready');
    await page.waitForTimeout(3000);
    expect(await openMics(page)).toBe(0);
});

test('a sound device change during a listen still names the reciter, then closes the microphone', async ({page}) => {
    await watchMics(page);
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    await page.waitForTimeout(2000);
    await deviceChange(page);
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 90_000});
    expect(await page.evaluate(() => (window as any).__mics.length)).toBe(2); // it did reopen on the new device
    expect(await openMics(page)).toBe(0);
    expect(errors).toEqual([]);
});

test('if the new microphone cannot be opened, the listen ends at once', async ({page}) => {
    await watchMics(page, 1); // the reopen after the device change is refused
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    await deviceChange(page);
    // before the fix the screen stayed on "Listening" until the 45 s limit
    await expect(page.locator('#listen-ring')).toContainText('Ready', {timeout: 5000});
    expect(await openMics(page)).toBe(0);
});

// Before the fix, Stop did nothing while the voice model was still loading: the screen said "Ready", and the
// microphone opened by itself as soon as the model was there, for a whole listen nobody had asked for.
test('Stop while the voice model is still loading: the microphone never opens', async ({page}) => {
    await watchMics(page);
    // hold the voice model back, like a first visit on a slow connection
    await page.route('**/models/voice.onnx', async route => {
        await new Promise(r => setTimeout(r, 4000));
        await route.continue();
    });
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Getting ready');
    await page.locator('#stop-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Ready');
    await page.waitForTimeout(9000); // the model arrives and loads meanwhile
    expect(await page.evaluate(() => (window as any).__mics.length)).toBe(0);
    await expect(page.locator('#listen-ring')).toContainText('Ready');
    // and the next listen works as usual
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 90_000});
    expect(await openMics(page)).toBe(0);
});

test('leaving the app while the voice model is still loading: the microphone never opens', async ({page}) => {
    await watchMics(page);
    await page.route('**/models/voice.onnx', async route => {
        await new Promise(r => setTimeout(r, 4000));
        await route.continue();
    });
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Getting ready');
    // the app goes to the background (the event the page gets when the tab is hidden or the phone app is left)
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('app-state-change', {detail: {isActive: false}})));
    await page.waitForTimeout(9000);
    expect(await page.evaluate(() => (window as any).__mics.length)).toBe(0);
});
