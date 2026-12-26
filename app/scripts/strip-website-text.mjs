// Takes the text under the website (<section id="about">) out of the Android start page.
// Capacitor runs this by itself after each copy of the web files ("capacitor:copy:after" in package.json).
// The Android app does not show that text, and leaving it in made it flash at each start.
import fs from 'node:fs';
import path from 'node:path';

if (process.env.CAPACITOR_PLATFORM_NAME && process.env.CAPACITOR_PLATFORM_NAME !== 'android') process.exit(0);
const PAGE = path.join(import.meta.dirname, '../android/app/src/main/assets/public/index.html');
const html = fs.readFileSync(PAGE, 'utf8');
const without = html.replace(/<section id="about"[\s\S]*?<\/section>\s*/, '');
if (without === html || without.includes('id="about"')) {
    console.error(`✖ The website text was not found as expected in ${PAGE}: see scripts/strip-website-text.mjs.`);
    process.exit(1);
}
fs.writeFileSync(PAGE, without);
console.log('✓ Website text left out of the Android start page.');
