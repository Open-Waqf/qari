import {expect, test} from '@playwright/test';
import {openApp} from './helpers';

// The person said no to the microphone question (on Android the phone stops asking after two refusals).
// Before December 2026 the message had no second line, so nothing said how to get out of it.
for (const [lang, heading, hint] of [
    ['en', 'Microphone access was refused', 'Allow the microphone for Qari Finder in the settings of your phone or browser, then try again.'],
    ['ar', 'تم رفض الوصول إلى الميكروفون', 'اسمح لقارئ فايندر باستخدام الميكروفون من إعدادات الهاتف أو المتصفح، ثم حاول مرة أخرى.'],
]) {
    test(`a refused microphone says how to allow it again (${lang})`, async ({page}) => {
        await page.addInitScript(() => {
            navigator.mediaDevices.getUserMedia = async () => {
                throw new DOMException('Permission denied', 'NotAllowedError');
            };
        });
        const errors = await openApp(page, '/', lang);
        await page.locator('#listen-btn').click();
        await expect(page.locator('#listen-ring')).toContainText(heading, {timeout: 60_000});
        await expect(page.locator('#hint')).toHaveText(hint);
        await expect(page.locator('#listen-btn')).toBeVisible(); // and the person can try again
        expect(errors).toEqual([]);
    });
}
