import {expect, test} from '@playwright/test';
import {fakeMic, humWav, openApp} from './helpers';

test.use(fakeMic(humWav('faint.wav', 0.0001)));

test('says "I do not hear a recitation"', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText('I do not hear a recitation', {timeout: 90_000});
    await expect(page.locator('#hint')).toContainText('Move closer');
});

test('never says "I do not recognise this voice" for silence', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-btn')).toHaveText(/Listen again/, {timeout: 90_000});
    await expect(page.locator('#listen-ring')).not.toContainText('I do not recognise this voice');
});
