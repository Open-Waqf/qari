import {expect, test} from '@playwright/test';
import {openApp} from './helpers';

test('the reciter list finds a name typed in Arabic or Latin letters, in any app language', async ({page}) => {
    for (const [lang, path] of [['en', '/'], ['ar', '/ar/'], ['fr', '/fr/'], ['ur', '/ur/']]) {
        await openApp(page, path, lang);
        await page.locator('#reciters-btn').click();
        const list = page.locator('reciter-list');
        await expect(list.locator('li')).toHaveCount(150);
        // each row shows both names
        await expect(list.locator('li', {hasText: 'Mishary'})).toContainText('مشاري');

        await list.locator('#search').fill('العفاسي');
        await expect(list.locator('li')).toHaveCount(1);
        await expect(list.locator('li')).toContainText('Mishary');

        await list.locator('#search').fill('shuraym');
        await expect(list.locator('li')).toHaveCount(1);
        await expect(list.locator('li')).toContainText('الشريم');

        await list.locator('#search').fill('nobody here');
        await expect(list.locator('li')).toHaveCount(0);
        await expect(list.locator('#no-result')).toBeVisible();

        // closing empties the search for the next time
        await page.keyboard.press('Escape'); // clears the search box
        await page.keyboard.press('Escape'); // closes the list
        await expect(list.locator('dialog')).toBeHidden();
        await page.locator('#reciters-btn').click();
        await expect(list.locator('#search')).toHaveValue('');
        await expect(list.locator('li')).toHaveCount(150);
    }
});

test('in Urdu, as in Arabic, each reciter is shown by his Arabic name first', async ({page}) => {
    await openApp(page, '/ur/', 'ur');
    await page.locator('#reciters-btn').click();
    const row = page.locator('reciter-list li', {hasText: 'Mishary'});
    await expect(row.locator('.main')).toHaveText('مشاري راشد العفاسي');
    await expect(row.locator('.other')).toHaveText('Mishary Rashid Alafasy');
});

test('the reciter list has a grab line and closes when pulled down, not on a small pull', async ({page}) => {
    await openApp(page, '/', 'en');
    await page.locator('#reciters-btn').click();
    const list = page.locator('reciter-list');
    const dialog = list.locator('dialog');
    await expect(dialog).toBeVisible();
    await expect(list.locator('.grip span')).toBeVisible();
    await page.waitForTimeout(300); // let the opening slide finish

    const grip = await list.locator('.grip').boundingBox();
    const x = grip!.x + grip!.width / 2, y = grip!.y + grip!.height / 2;

    // a short, slow pull springs back
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + 30, {steps: 10});
    await page.waitForTimeout(300);
    await page.mouse.up();
    await page.waitForTimeout(400);
    await expect(dialog).toBeVisible();

    // a long pull closes it
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + 400, {steps: 20});
    await page.mouse.up();
    await expect(dialog).toBeHidden();

    // pulling on the Close button area does not start a drag; the button still works
    await page.locator('#reciters-btn').click();
    await list.getByRole('button', {name: 'Close'}).click();
    await expect(dialog).toBeHidden();
});
