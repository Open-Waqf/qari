/** The "Hear more" link after a name: every reciter's mp3quran.net page, checked by hand in December 2026. */
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {describe, expect, it} from 'vitest';

const shipped = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../public/models/voiceprints.json'), 'utf-8'));
const source = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../../tools/reciters.json'), 'utf-8'));

describe('reciter pages on mp3quran.net', () => {
    it('every reciter has a page, except the two mp3quran does not carry', () => {
        const without = shipped.reciters.filter((r: any) => !r.page).map((r: any) => r.id);
        expect(without).toEqual(['karim_mansouri', 'aziz_alili']);
    });
    it('page names are plain path names, and no two reciters share one', () => {
        const pages = shipped.reciters.filter((r: any) => r.page).map((r: any) => r.page);
        for (const p of pages) expect(p).toMatch(/^[a-z0-9_-]+$/);
        expect(new Set(pages).size).toBe(pages.length);
    });
    it('the app has the same pages as tools/reciters.json (enroll.py copies them)', () => {
        const fromTools = Object.fromEntries(source.reciters.map((r: any) => [r.id, r.page]));
        for (const r of shipped.reciters) expect(r.page).toBe(fromTools[r.id]);
    });
});
