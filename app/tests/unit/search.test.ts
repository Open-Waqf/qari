import {describe, expect, it} from 'vitest';
import {readFileSync} from 'node:fs';
import {fold, matchesSearch} from '../../src/core/search';

const reciters: { id: string; en: string; ar: string }[] = JSON.parse(readFileSync('public/models/voiceprints.json', 'utf8')).reciters;
const find = (q: string) => reciters.filter(r => matchesSearch(r, q)).map(r => r.id);

describe('reciter search, in Arabic and Latin letters', () => {
    it('finds a reciter by his Latin name whatever the case, hyphens and spaces', () => {
        expect(find('alafasy')).toEqual(['mishary_al_afasy']);
        expect(find('Mishary Rashid')).toEqual(['mishary_al_afasy']);
        expect(find('SUDAIS')).toEqual(['abdulrahman_sudais']);
    });

    it('finds a reciter by his Arabic name with or without harakat and hamza', () => {
        expect(find('العفاسي')).toEqual(['mishary_al_afasy']);
        expect(find('السُّدَيْس')).toEqual(['abdulrahman_sudais']);
        expect(find('احمد العجمي')).toEqual(find('أحمد العجمي'));
        expect(find('احمد العجمي').length).toBe(1);
    });

    it('folds common spelling differences of the same name', () => {
        expect(find('shuraym')).toEqual(find('Shuraim'));
        expect(find('shuraym').length).toBe(1);
        expect(find('jibril')).toEqual(find('Jibreel'));
        expect(find('jibril').length).toBe(1);
        expect(find('ayyoub')).toEqual(find('Ayyub'));
        expect(fold('Hudhaïfy')).toBe(fold('hudhaify'));
        expect(fold('مدرسة')).toBe(fold('مدرسه'));
        expect(fold('موسى')).toBe(fold('موسي'));
    });

    it('an empty search shows everyone, an unknown name no one', () => {
        expect(find('  ')).toHaveLength(reciters.length);
        expect(find('Smith')).toEqual([]);
    });
});
