import {EVENTS} from './events';
import {type Lang, langDir, langPath, LANGS} from './langs';

const en = {
    appTitle: 'Qari',
    appAccent: 'Finder',
    subtitle: 'Who is reciting?',
    language: 'Language',

    listenBtn: 'Listen',
    stopBtn: 'Stop',
    againBtn: 'Listen again',
    loading: 'Getting ready…',
    ready: 'Ready',
    holdNear: 'Hold your phone near the recitation',
    listening: 'Listening…',
    thinking: 'Checking…',
    matchFound: 'Reciter found',
    notInList: 'Not in my list',
    notInListHint: 'I only give a name when I am sure. This voice does not match a reciter I know well enough.',
    tooQuiet: 'Too quiet',
    tooQuietHint: 'Move closer to the sound and try again.',
    secondsLeft: 'seconds left',

    historyTitle: 'Found this session',
    knownReciters: 'Reciters I know',
    close: 'Close',

    welcomeTitle: 'Welcome to Qari Finder',
    welcomeDesc: 'Hold your phone near a Quran recitation. In about 10 seconds the app tells you who is reciting, if the reciter is in its list.',
    privacyTitle: 'Private by design',
    privacyDesc: 'The sound is analysed on your device and never leaves it. Nothing is recorded or stored.',
    getStarted: 'Start',

    micDenied: 'Microphone access was refused',
    errorGeneric: 'Something went wrong. Try again.',

    install: 'Install app',
    installPrompt: 'Install Qari Finder to use it offline.',
    notNow: 'Not now',
    newUpdate: 'A new version is available.',
    refresh: 'Update',
    dismiss: 'Later',
};

export type Dict = typeof en;

export const translations: Record<Lang, Dict> = {
    en,
    ar: {
        appTitle: 'قارئ',
        appAccent: 'فايندر',
        subtitle: 'من القارئ؟',
        language: 'اللغة',

        listenBtn: 'استمع',
        stopBtn: 'إيقاف',
        againBtn: 'استمع مرة أخرى',
        loading: 'جارٍ التحضير…',
        ready: 'جاهز',
        holdNear: 'قرّب هاتفك من صوت التلاوة',
        listening: 'جارٍ الاستماع…',
        thinking: 'جارٍ التحقق…',
        matchFound: 'تم التعرف على القارئ',
        notInList: 'ليس في قائمتي',
        notInListHint: 'لا أذكر اسماً إلا إذا كنت متأكداً. هذا الصوت لا يطابق قارئاً أعرفه بما يكفي.',
        tooQuiet: 'الصوت منخفض جداً',
        tooQuietHint: 'اقترب من مصدر الصوت وحاول مرة أخرى.',
        secondsLeft: 'ثوانٍ متبقية',

        historyTitle: 'تم التعرف عليهم في هذه الجلسة',
        knownReciters: 'القرّاء الذين أعرفهم',
        close: 'إغلاق',

        welcomeTitle: 'مرحباً بك في قارئ فايندر',
        welcomeDesc: 'قرّب هاتفك من تلاوة للقرآن. خلال نحو 10 ثوانٍ يخبرك التطبيق من القارئ، إذا كان في قائمته.',
        privacyTitle: 'الخصوصية أولاً',
        privacyDesc: 'يُحلَّل الصوت على جهازك ولا يغادره أبداً. لا يُسجَّل شيء ولا يُحفظ.',
        getStarted: 'ابدأ',

        micDenied: 'تم رفض الوصول إلى الميكروفون',
        errorGeneric: 'حدث خطأ. حاول مرة أخرى.',

        install: 'تثبيت التطبيق',
        installPrompt: 'ثبّت قارئ فايندر لاستخدامه بدون إنترنت.',
        notNow: 'ليس الآن',
        newUpdate: 'يوجد إصدار جديد.',
        refresh: 'تحديث',
        dismiss: 'لاحقاً',
    },
    fr: {
        appTitle: 'Qari',
        appAccent: 'Finder',
        subtitle: 'Qui récite ?',
        language: 'Langue',

        listenBtn: 'Écouter',
        stopBtn: 'Arrêter',
        againBtn: 'Écouter à nouveau',
        loading: 'Préparation…',
        ready: 'Prêt',
        holdNear: 'Approchez votre téléphone de la récitation',
        listening: 'Écoute en cours…',
        thinking: 'Vérification…',
        matchFound: 'Récitateur trouvé',
        notInList: 'Pas dans ma liste',
        notInListHint: 'Je ne donne un nom que si je suis sûr. Cette voix ne correspond pas assez à un récitateur que je connais.',
        tooQuiet: 'Son trop faible',
        tooQuietHint: 'Rapprochez-vous du son et réessayez.',
        secondsLeft: 'secondes restantes',

        historyTitle: 'Trouvés pendant cette session',
        knownReciters: 'Récitateurs que je connais',
        close: 'Fermer',

        welcomeTitle: 'Bienvenue dans Qari Finder',
        welcomeDesc: 'Approchez votre téléphone d\'une récitation du Coran. En 10 secondes environ, l\'application vous dit qui récite, si le récitateur est dans sa liste.',
        privacyTitle: 'Privé par conception',
        privacyDesc: 'Le son est analysé sur votre appareil et ne le quitte jamais. Rien n\'est enregistré ni conservé.',
        getStarted: 'Commencer',

        micDenied: 'L\'accès au microphone a été refusé',
        errorGeneric: 'Une erreur est survenue. Réessayez.',

        install: 'Installer l\'application',
        installPrompt: 'Installez Qari Finder pour l\'utiliser hors ligne.',
        notNow: 'Pas maintenant',
        newUpdate: 'Une nouvelle version est disponible.',
        refresh: 'Mettre à jour',
        dismiss: 'Plus tard',
    },
    es: {
        appTitle: 'Qari',
        appAccent: 'Finder',
        subtitle: '¿Quién recita?',
        language: 'Idioma',

        listenBtn: 'Escuchar',
        stopBtn: 'Detener',
        againBtn: 'Escuchar de nuevo',
        loading: 'Preparando…',
        ready: 'Listo',
        holdNear: 'Acerca tu teléfono a la recitación',
        listening: 'Escuchando…',
        thinking: 'Comprobando…',
        matchFound: 'Recitador encontrado',
        notInList: 'No está en mi lista',
        notInListHint: 'Solo doy un nombre cuando estoy seguro. Esta voz no coincide lo suficiente con un recitador que conozco.',
        tooQuiet: 'Sonido demasiado bajo',
        tooQuietHint: 'Acércate al sonido e inténtalo de nuevo.',
        secondsLeft: 'segundos restantes',

        historyTitle: 'Encontrados en esta sesión',
        knownReciters: 'Recitadores que conozco',
        close: 'Cerrar',

        welcomeTitle: 'Bienvenido a Qari Finder',
        welcomeDesc: 'Acerca tu teléfono a una recitación del Corán. En unos 10 segundos la aplicación te dice quién recita, si el recitador está en su lista.',
        privacyTitle: 'Privado por diseño',
        privacyDesc: 'El sonido se analiza en tu dispositivo y nunca sale de él. No se graba ni se guarda nada.',
        getStarted: 'Empezar',

        micDenied: 'Se rechazó el acceso al micrófono',
        errorGeneric: 'Algo salió mal. Inténtalo de nuevo.',

        install: 'Instalar la aplicación',
        installPrompt: 'Instala Qari Finder para usarlo sin conexión.',
        notNow: 'Ahora no',
        newUpdate: 'Hay una nueva versión disponible.',
        refresh: 'Actualizar',
        dismiss: 'Más tarde',
    },
    it: {
        appTitle: 'Qari',
        appAccent: 'Finder',
        subtitle: 'Chi sta recitando?',
        language: 'Lingua',

        listenBtn: 'Ascolta',
        stopBtn: 'Ferma',
        againBtn: 'Ascolta di nuovo',
        loading: 'Preparazione…',
        ready: 'Pronto',
        holdNear: 'Avvicina il telefono alla recitazione',
        listening: 'In ascolto…',
        thinking: 'Verifica…',
        matchFound: 'Recitatore trovato',
        notInList: 'Non è nella mia lista',
        notInListHint: 'Do un nome solo quando sono sicuro. Questa voce non corrisponde abbastanza a un recitatore che conosco.',
        tooQuiet: 'Suono troppo basso',
        tooQuietHint: 'Avvicinati al suono e riprova.',
        secondsLeft: 'secondi rimanenti',

        historyTitle: 'Trovati in questa sessione',
        knownReciters: 'Recitatori che conosco',
        close: 'Chiudi',

        welcomeTitle: 'Benvenuto in Qari Finder',
        welcomeDesc: 'Avvicina il telefono a una recitazione del Corano. In circa 10 secondi l\'app ti dice chi sta recitando, se il recitatore è nella sua lista.',
        privacyTitle: 'Privato per progettazione',
        privacyDesc: 'Il suono viene analizzato sul tuo dispositivo e non lo lascia mai. Nulla viene registrato o conservato.',
        getStarted: 'Inizia',

        micDenied: 'Accesso al microfono negato',
        errorGeneric: 'Qualcosa è andato storto. Riprova.',

        install: 'Installa l\'app',
        installPrompt: 'Installa Qari Finder per usarlo offline.',
        notNow: 'Non ora',
        newUpdate: 'È disponibile una nuova versione.',
        refresh: 'Aggiorna',
        dismiss: 'Più tardi',
    },
};

const isLang = (v: unknown): v is Lang => (LANGS as readonly string[]).includes(v as string);

/** Language from the page path: "/" is English, "/ar/", "/fr/"... are the others. */
export function langFromPath(pathname: string): Lang | null {
    const first = pathname.split('/')[1];
    return isLang(first) ? first : pathname === '/' || pathname === '/index.html' ? 'en' : null;
}

class I18nManager {
    currentLang: Lang;

    constructor() {
        const saved = localStorage.getItem('lang');
        const fromBrowser = navigator.language?.slice(0, 2);
        const fromPath = langFromPath(location.pathname);
        // a saved choice wins; then a language page the user opened; then the browser language
        this.currentLang = isLang(saved) ? saved : fromPath && fromPath !== 'en' ? fromPath : isLang(fromBrowser) ? fromBrowser : 'en';
        this.apply();
    }

    set(lang: Lang) {
        this.currentLang = lang;
        localStorage.setItem('lang', lang);
        history.replaceState(null, '', langPath(lang));
        this.apply();
    }

    private apply() {
        document.documentElement.lang = this.currentLang;
        document.documentElement.dir = langDir(this.currentLang);
        window.dispatchEvent(new CustomEvent(EVENTS.LANG_CHANGE));
    }

    get t(): Dict {
        return translations[this.currentLang];
    }
}

export const i18n = new I18nManager();
