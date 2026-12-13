/**
 * Finds a reciter by any part of his Arabic or Latin name, whatever the app language.
 *
 * Both the name and what was typed are folded the same way, so small spelling differences still match:
 * - Arabic: harakat and tatweel removed, أ إ آ ٱ → ا, ة → ه, ى → ي, ؤ → و, ئ → ي.
 * - Latin: lower case, accents removed, long-vowel spellings folded (aa → a, ee → i, oo/ou → u, y → i),
 *   doubled letters made single ("Ash-Shuraim" and "Shuraym" both become "ashuraim" / "shuraim").
 * - Spaces, hyphens and other signs are ignored ("alafasy" finds "Al-Afasy").
 */
export interface Named {
    en: string;
    ar: string;
}

export function fold(text: string): string {
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Latin accents
        .replace(/[\u064b-\u065f\u0670\u0640]/g, '') // harakat, superscript alif, tatweel
        .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627') // آ أ إ ٱ → ا
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .toLowerCase()
        .replace(/[^a-z0-9\u0621-\u064a]/g, '') // keep only letters and digits
        .replace(/aa/g, 'a')
        .replace(/ee/g, 'i')
        .replace(/oo|ou/g, 'u')
        .replace(/y/g, 'i')
        .replace(/([a-z])\1+/g, '$1');
}

export function matchesSearch(r: Named, query: string): boolean {
    const q = fold(query);
    return !q || fold(r.en).includes(q) || fold(r.ar).includes(q);
}
