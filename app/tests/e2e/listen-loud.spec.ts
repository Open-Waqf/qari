import {expect, test} from '@playwright/test';
import {fakeMic, humWav, openApp} from './helpers';

// a sound that rises and falls like a voice, three times too loud for the microphone: its peaks are cut flat
test.use(fakeMic(humWav('too-loud.wav', 3, 4)));

test('a sound too loud for the microphone is "The sound is too loud", with the way out, not "move closer"', async ({page}) => {
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('The sound is too loud', {timeout: 90_000});
    await expect(page.locator('#hint')).toContainText('Move away from the sound or lower the microphone level');
    await expect(page.locator('#match-history')).toBeHidden();
    expect(errors).toEqual([]);
});
