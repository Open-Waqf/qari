import {expect, test} from '@playwright/test';
import {fakeMic, humWav, openApp} from './helpers';

// a sound that rises and falls like speech but is nobody's voice
test.use(fakeMic(humWav('pulsed.wav', 0.2, 4)));

test('says "Not in my list" and never a name', async ({page}) => {
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Not in my list', {timeout: 90_000});
    await expect(page.locator('#hint')).toContainText('only give a name when I am sure');
    await expect(page.locator('#match-history')).toBeHidden();
    expect(errors).toEqual([]);
});
