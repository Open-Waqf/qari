import {expect, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

// A clear recording: the app is sure after the first 4 s chunk (measured with the shipped voiceprints)
test.use(fakeMic(fixture('phone/near/Yasser_Ad-Dussary_128kbps.wav')));

test('a clearly recognised voice is named before the 10 s are over, and the microphone is closed', async ({page}) => {
    await page.addInitScript(() => {
        const w = window as any;
        w.__mics = [];
        const real = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async c => {
            const s = await real(c);
            w.__mics.push(s);
            return s;
        };
    });
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('seconds left', {timeout: 60_000});
    const started = Date.now();
    await expect(page.locator('#listen-ring')).toContainText('Yasser', {timeout: 30_000});
    const seconds = (Date.now() - started) / 1000;
    expect(seconds).toBeLessThan(8); // a full listen takes 10 s
    await expect(page.locator('#status-pill')).toContainText('Reciter found');
    await expect(page.locator('#match-history')).toContainText('Yasser');
    const open = await page.evaluate(() =>
        (window as any).__mics.filter((s: MediaStream) => s.getTracks().some(t => t.readyState === 'live')).length);
    expect(open).toBe(0);
    expect(errors).toEqual([]);
});
