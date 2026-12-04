/** The interface languages. English lives at "/", the others at "/<code>/". */
export const LANGS = ['en', 'ar', 'fr', 'es', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = {en: 'English', ar: 'العربية', fr: 'Français', es: 'Español', it: 'Italiano'};
export const langPath = (lang: Lang) => (lang === 'en' ? '/' : `/${lang}/`);
export const langDir = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');
