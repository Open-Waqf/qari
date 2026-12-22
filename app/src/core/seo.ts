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
        description: 'Find a Quran reciter by voice. Hold your phone near a recitation and the app identifies who is reciting. Free, private, offline: the sound never leaves your device.',
        shortTitle: 'Qari Finder: who is reciting?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    ar: {
        title: 'قارئ فايندر: من يتلو القرآن؟',
        description: 'معرفة اسم القارئ من صوته: قرّب هاتفك من تلاوة للقرآن واعرف من القارئ. مجاني، خاص، ويعمل بدون إنترنت: الصوت لا يغادر جهازك.',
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
    id: {
        title: 'Qari Finder: siapa yang membaca Al-Qur\'an?',
        description: 'Dekatkan ponsel Anda ke bacaan Al-Qur\'an dan ketahui siapa qarinya. Gratis, privat, bekerja tanpa internet: suara tidak pernah keluar dari perangkat Anda.',
        shortTitle: 'Qari Finder: siapa yang membaca?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    ur: {
        title: 'قاری فائنڈر: قرآن کی تلاوت کون کر رہا ہے؟',
        description: 'اپنا فون قرآن کی تلاوت کے قریب رکھیں اور جانیں کہ قاری کون ہے۔ مفت، نجی، اور انٹرنیٹ کے بغیر چلتی ہے: آواز آپ کے آلے سے باہر نہیں جاتی۔',
        shortTitle: 'قاری فائنڈر: کون تلاوت کر رہا ہے؟',
        appName: 'قاری فائنڈر',
        shortName: 'قاری',
    },
    tr: {
        title: 'Qari Finder: Kur\'an\'ı kim okuyor?',
        description: 'Telefonunuzu bir Kur\'an tilavetine yaklaştırın ve kimin okuduğunu öğrenin. Ücretsiz, gizli, internetsiz çalışır: ses cihazınızdan asla çıkmaz.',
        shortTitle: 'Qari Finder: kim okuyor?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    bn: {
        title: 'Qari Finder: কে কুরআন তিলাওয়াত করছেন?',
        description: 'কুরআন তিলাওয়াতের কাছে ফোন ধরুন এবং জেনে নিন কে তিলাওয়াত করছেন। বিনামূল্যে, ব্যক্তিগত, ইন্টারনেট ছাড়া চলে: শব্দ কখনো আপনার ডিভাইসের বাইরে যায় না।',
        shortTitle: 'Qari Finder: কে তিলাওয়াত করছেন?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
    fa: {
        title: 'قاری فایندر: چه کسی قرآن تلاوت می‌کند؟',
        description: 'گوشی را نزدیک تلاوت قرآن بگیرید و بفهمید قاری کیست. رایگان، خصوصی، بدون اینترنت: صدا هرگز از دستگاه شما بیرون نمی‌رود.',
        shortTitle: 'قاری فایندر: قاری کیست؟',
        appName: 'قاری فایندر',
        shortName: 'قاری',
    },
    ms: {
        title: 'Qari Finder: siapa yang membaca Al-Quran?',
        description: 'Dekatkan telefon anda kepada bacaan Al-Quran dan ketahui siapa qarinya. Percuma, peribadi, berfungsi tanpa internet: bunyi tidak pernah keluar dari peranti anda.',
        shortTitle: 'Qari Finder: siapa yang membaca?',
        appName: 'Qari Finder',
        shortName: 'Qari Finder',
    },
};

export const seo = (lang: Lang) => ({lang, dir: langDir(lang), path: langPath(lang), ...TEXT[lang]});
export const manifestPath = (lang: Lang) => (lang === 'en' ? '/manifest.webmanifest' : `/manifest.${lang}.webmanifest`);
