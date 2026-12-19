import {readFileSync} from 'node:fs';
import {expect, test} from '@playwright/test';
import {fakeMic, fixture, openApp} from './helpers';

test.use(fakeMic(fixture('phone/near/Alafasy_128kbps.wav')));

test('without ?debug=1 there is no debug panel', async ({page}) => {
    await openApp(page, '/', 'en');
    await expect(page.locator('#listen-btn')).toBeVisible();
    await expect(page.locator('#debug-panel')).toHaveCount(0);
});

test('?debug=1 shows the numbers behind the answer and saves the sound that was heard', async ({page}) => {
    const errors = await openApp(page, '/?debug=1', 'en');
    await expect(page.locator('#debug-panel')).toContainText('listen once');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Mishary', {timeout: 90_000});

    const report = page.locator('#debug-panel #report');
    await expect(report).toContainText(/1\. mishary_al_afasy 0\.\d{3}/);
    await expect(report).toContainText(/lead: 0\.\d{3}/);
    await expect(report).toContainText(/steadiness \(loud\/soft, voice band\): \d+\.\d{2}/);
    await expect(report).toContainText(/too loud \(samples at full scale\): 0\.00 %/);
    await expect(report).toContainText(/microphone: \d{5} Hz, heard \d+\.\d s/);
    // a clear voice is named early, so the listen may be shorter than 10 s
    const heard = Number((await report.innerText()).match(/heard (\d+\.\d) s/)![1]);
    expect(heard).toBeGreaterThanOrEqual(4);
    expect(heard).toBeLessThanOrEqual(10);
    await expect(report).toContainText('browser cleaning: echo off, noise off, gain off');
    await expect(page.locator('#mic-cleaned')).toHaveCount(0);

    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#debug-panel #save-heard').click()]);
    expect(download.suggestedFilename()).toMatch(/^qari-heard-.*\.wav$/);
    const wav = readFileSync(await download.path());
    expect(wav.toString('ascii', 0, 4)).toBe('RIFF');
    expect(wav.readUInt32LE(24)).toBe(16000);        // 16 kHz, what the voice model was given
    expect((wav.length - 44) / 2 / 16000).toBeCloseTo(heard, 1); // exactly what was heard
    expect(errors).toEqual([]);
});
