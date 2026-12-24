import {expect, test} from '@playwright/test';
import {fakeMic, humWav, openApp} from './helpers';

// a sound that rises and falls like speech but is nobody's voice
test.use(fakeMic(humWav('pulsed.wav', 0.2, 4)));

// Since the "Not sure" answer, a voice-like sound close to someone gets "Not sure": still never a name.
test('says "Not sure" or "I do not recognise this voice", and never a name', async ({page}) => {
    const errors = await openApp(page, '/', 'en');
    await page.locator('#listen-btn').click();
    await expect(page.locator('#listen-ring')).toContainText(/Not sure|I do not recognise this voice/, {timeout: 90_000});
    await expect(page.locator('#status-pill')).not.toContainText('Reciter found');
    await expect(page.locator('#match-history')).toBeHidden();
    await expect(page.locator('#result-actions')).toHaveCount(0); // nothing to hear more of or share
    expect(errors).toEqual([]);
});
