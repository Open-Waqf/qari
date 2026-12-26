/** The "Hear more" link after a name: every reciter's mp3quran.net page, checked by hand in December 2026. */
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {describe, expect, it} from 'vitest';

const shipped = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../public/models/voiceprints.json'), 'utf-8'));
const source = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../../tools/reciters.json'), 'utf-8'));

describe('reciter pages on mp3quran.net', () => {
    it('every reciter has a page, except the two mp3quran does not carry and the two its list of pages leaves out', () => {
        const without = shipped.reciters.filter((r: any) => !r.page).map((r: any) => r.id);
        expect(without).toEqual(['karim_mansouri', 'aziz_alili', 'abdullah_kandari', 'ahmad_amer']);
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
    it('the app has the same limits as tools/reciters.json: of the 56 first reciters only Abdul Basit and Al-Juhani have one, the ones added in bulk need 0.66', () => {
        const fromTools = Object.fromEntries(source.reciters.map((r: any) => [r.id, r.limit]));
        for (const r of shipped.reciters) expect(r.limit).toBe(fromTools[r.id]);
        // Room noise sounds most like Al-Juhani's voiceprint (0.55 to 0.62 on 68 of 73 noise listens, December 2026).
        // Slow recitation by someone else sounds most like Abdul Basit's: he got 8 of the 10 wrong names of the
        // held-out test. With 0.66 a slow reciter taken out of the list is named in 6.6% of listens, not 19.7%.
        expect(shipped.reciters.slice(0, 56).filter((r: any) => r.limit !== undefined).map((r: any) => [r.id, r.limit]))
            .toEqual([['abdulbasit_abdulsamad', 0.66], ['abdullah_al_juhani', 0.66]]);
        expect(shipped.reciters.slice(56).every((r: any) => r.limit === 0.66)).toBe(true);
        // Abdul Basit's Murattal voiceprint from three surahs needs only the list's 0.60: strangers do not sound like it.
        expect(shipped.prints.filter((p: any) => p.limit !== undefined).map((p: any) => [shipped.reciters[p.r].id, p.src, p.limit]))
            .toEqual(Array(2).fill(['abdulbasit_abdulsamad', 'quranicaudio:abdul_basit_murattal', 0.6]));
    });
});
