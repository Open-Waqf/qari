import {expect, test} from '@playwright/test';
import {fakeMic, humWav, openApp} from './helpers';

test.use(fakeMic(humWav('faint.wav', 0.0001)));

test('says "Too quiet"', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('Too quiet', {timeout: 90_000});
    await expect(page.locator('#hint')).toContainText('Move closer');
});
