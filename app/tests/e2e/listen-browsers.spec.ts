import {readFileSync} from 'node:fs';
import {expect, test} from '@playwright/test';
import {fixture, openApp} from './helpers';

/**
 * The whole listen in every browser engine: microphone, converter (AudioWorklet), voice model (WebAssembly in a
 * worker), rule. Only Chromium can play a file as its fake microphone, so here the page's own microphone is replaced
 * by the recording played through Web Audio. Everything after getUserMedia is the app's real code.
 */
test('a known reciter is named, whatever the browser engine', async ({page}) => {
    const wav = readFileSync(fixture('phone/near/Yasser_Ad-Dussary_128kbps.wav'));
    await page.route('**/__test-mic.wav', route => route.fulfill({body: wav, contentType: 'audio/wav'}));
    await page.addInitScript(() => {
        navigator.mediaDevices.getUserMedia = async () => {
            const ctx = new AudioContext();
            await ctx.resume();
            const sound = await ctx.decodeAudioData(await (await fetch('/__test-mic.wav')).arrayBuffer());
            const source = ctx.createBufferSource();
            source.buffer = sound;
            source.loop = true;
            const out = ctx.createMediaStreamDestination();
            source.connect(out);
            source.start();
            return out.stream;
        };
    });
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Yasser', {timeout: 90_000});
    await expect(page.locator('#status-pill')).toContainText('Reciter found');
    expect(errors).toEqual([]);
});
