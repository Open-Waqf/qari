import {expect, test} from '@playwright/test';
import {openApp} from './helpers';

// Measured before the fix: the Listen button was cut off by up to 113 px on a 640 px high screen.
const SCREENS = [{width: 360, height: 640}, {width: 375, height: 667}, {width: 360, height: 720}, {width: 320, height: 568}];
const LANGS = ['en', 'ar', 'fr', 'es', 'it', 'id', 'ur', 'tr', 'bn', 'fa', 'ms'];
// The tallest screens: the answers with the longest hints, in every language.
const ANSWERS = [
    {phase: 'idle'},
    {phase: 'nomatch'},
    {phase: 'unsure'},
    {phase: 'error', errorMsg: 'downloadFailed', errorHint: 'downloadFailedHint'},
];

for (const lang of LANGS) {
    test(`the button stays on screen on small phones (${lang})`, async ({page}) => {
        await openApp(page, lang === 'en' ? '/' : `/${lang}/`, lang);
        await page.locator('#listen-btn').waitFor();
        const cut: string[] = [];
        for (const screen of SCREENS) {
            await page.setViewportSize(screen);
            for (const a of ANSWERS) {
                await page.evaluate(a => {
                    const app = document.querySelector('qari-app') as any;
                    app.errorMsg = a.errorMsg ? app.t[a.errorMsg] : '';
                    app.errorHint = a.errorHint ? app.t[a.errorHint] : '';
                    app.phase = a.phase;
                }, a);
                await page.waitForTimeout(50);
                const {bottom, wide} = await page.evaluate(() => {
                    scrollTo(0, 0);
                    return {bottom: document.querySelector('#listen-btn')!.getBoundingClientRect().bottom - innerHeight,
                        wide: document.documentElement.scrollWidth - innerWidth};
                });
                if (bottom > 0 || wide > 0) cut.push(`${screen.width}x${screen.height} ${a.phase}: button cut by ${Math.ceil(bottom)} px, sideways ${wide} px`);
            }
        }
        expect(cut).toEqual([]);
    });
}
