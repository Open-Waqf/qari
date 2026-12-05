import {type Lang, langDir, langPath} from './langs';

export const SITE = {
    origin: 'https://qari.open-waqf.org',
} as const;

/** The link preview picture, in the page's language (made by `npm run play:screenshots -- --og`). */
export const ogImage = (lang: Lang) => `${SITE.origin}/${lang === 'en' ? 'og-image.jpg' : `og-image-${lang}.jpg`}`;

interface SeoText {
    title: string;
    description: string;
    shortTitle: string;
    appName: string;
    shortName: string;
}

const TEXT: Record<Lang, SeoText> = {
    en: {
        title: 'Qari Finder: who is reciting the Quran?',
        description: 'Hold your phone near a Quran recitation and find out who is reciting. Free, private, works offline: the sound never leaves your device.',
        shortTitle: 'Qari Finder: who is reciting?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    ar: {
        title: 'قارئ فايندر: من يتلو القرآن؟',
        description: 'قرّب هاتفك من تلاوة للقرآن واعرف من القارئ. مجاني، خاص، ويعمل بدون إنترنت: الصوت لا يغادر جهازك.',
        shortTitle: 'قارئ فايندر: من القارئ؟',
        appName: 'قارئ فايندر',
        shortName: 'قارئ',
    },
    fr: {
        title: 'Qari Finder : qui récite le Coran ?',
        description: 'Approchez votre téléphone d\'une récitation du Coran et découvrez qui récite. Gratuit, privé, fonctionne hors ligne : le son ne quitte jamais votre appareil.',
        shortTitle: 'Qari Finder : qui récite ?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    es: {
        title: 'Qari Finder: ¿quién recita el Corán?',
        description: 'Acerca tu teléfono a una recitación del Corán y descubre quién recita. Gratis, privado, funciona sin conexión: el sonido nunca sale de tu dispositivo.',
        shortTitle: 'Qari Finder: ¿quién recita?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    it: {
        title: 'Qari Finder: chi sta recitando il Corano?',
        description: 'Avvicina il telefono a una recitazione del Corano e scopri chi sta recitando. Gratuito, privato, funziona offline: il suono non lascia mai il tuo dispositivo.',
        shortTitle: 'Qari Finder: chi recita?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
};

export const seo = (lang: Lang) => ({lang, dir: langDir(lang), path: langPath(lang), ...TEXT[lang]});
export const manifestPath = (lang: Lang) => (lang === 'en' ? '/manifest.webmanifest' : `/manifest.${lang}.webmanifest`);
