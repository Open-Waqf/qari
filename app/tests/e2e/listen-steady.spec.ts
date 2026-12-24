import {expect, test} from '@playwright/test';
import {fakeMic, humWav, openApp} from './helpers';

// a loud, steady noise (a fan, an engine)
test.use(fakeMic(humWav('hum.wav', 0.2)));

test('a loud steady noise is "I do not hear a recitation", not "I do not recognise this voice"', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('I do not hear a recitation', {timeout: 90_000});
    await expect(page.locator('#match-history')).toBeHidden();
});
