import {mkdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import type {Page} from '@playwright/test';

export const fixture = (file: string) => resolve(import.meta.dirname, '../fixtures', file);

/** Chromium plays this file as if it came from the microphone. */
export const fakeMic = (wavPath: string) => ({
    launchOptions: {
        args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${wavPath}`],
    },
});

/** Writes a 12 s mono 16-bit wav of a hum (not a voice) and returns its path. */
export function humWav(name: string, level: number, pulse = 0): string {
    const rate = 48000, n = rate * 12;
    const buf = Buffer.alloc(44 + n * 2);
    buf.write('RIFF', 0);
    buf.writeUInt32LE(36 + n * 2, 4);
    buf.write('WAVEfmt ', 8);
    buf.writeUInt32LE(16, 16);
    buf.writeUInt16LE(1, 20);
    buf.writeUInt16LE(1, 22);
    buf.writeUInt32LE(rate, 24);
    buf.writeUInt32LE(rate * 2, 28);
    buf.writeUInt16LE(2, 32);
    buf.writeUInt16LE(16, 34);
    buf.write('data', 36);
    buf.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) {
        const t = i / rate;
        // pulse = 0: a steady hum. pulse = 4: it swells and stops four times a second, like syllables.
        const envelope = pulse ? Math.max(0, Math.sin(2 * Math.PI * pulse * t)) : 1;
        const v = level * envelope * (Math.sin(2 * Math.PI * 100 * t) + 0.5 * Math.sin(2 * Math.PI * 1750 * t));
        buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2);
    }
    const dir = resolve(import.meta.dirname, '../../test-results/audio');
    mkdirSync(dir, {recursive: true});
    const out = resolve(dir, name);
    writeFileSync(out, buf);
    return out;
}

/** Opens the app as a returning user (no welcome screen) and fails the test on any page error. */
export async function openApp(page: Page, path = '/', lang?: string) {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    await page.addInitScript(l => {
        localStorage.setItem('qari_has_onboarded', 'true');
        if (l) localStorage.setItem('lang', l);
    }, lang);
    await page.goto(path);
    return errors;
}
