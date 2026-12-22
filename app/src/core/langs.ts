/** The interface languages. English lives at "/", the others at "/<code>/". */
export const LANGS = ['en', 'ar', 'fr', 'es', 'it', 'id', 'ur', 'tr', 'bn', 'fa', 'ms'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = {
    en: 'English', ar: 'العربية', fr: 'Français', es: 'Español', it: 'Italiano', id: 'Bahasa Indonesia', ur: 'اردو', tr: 'Türkçe', bn: 'বাংলা', fa: 'فارسی', ms: 'Bahasa Melayu',
};
export const langPath = (lang: Lang) => (lang === 'en' ? '/' : `/${lang}/`);
/** Languages written in Arabic letters: right to left, and reciters shown by their Arabic name first. */
export const arabicScript = (lang: Lang) => lang === 'ar' || lang === 'ur' || lang === 'fa';
export const langDir = (lang: Lang) => (arabicScript(lang) ? 'rtl' : 'ltr');
