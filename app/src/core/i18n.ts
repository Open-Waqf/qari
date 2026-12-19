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
    firstDownload: 'First use: downloading the voice model ({mb} MB). After this the app works offline.',
    ready: 'Ready',
    holdNear: 'Hold your phone near the recitation',
    listening: 'Listening…',
    thinking: 'Checking…',
    matchFound: 'Reciter found',
    notInList: 'Not in my list',
    notInListHint: 'I only give a name when I am sure. This voice does not match a reciter I know well enough. Slow, melodic recitation (Mujawwad) is harder for me.',
    noVoice: 'I do not hear a recitation',
    noVoiceHint: 'Move closer to the sound and try again.',
    unsure: 'Not sure',
    maybe: 'Maybe, not sure',
    micCleaned: 'Your browser cleans the microphone sound, so answers may be weaker. Another browser may do better.',
    unsureHint: 'Move closer to the sound and try again. If it still fails, this reciter may not be in my list.',
    secondsLeft: 'seconds left',

    historyTitle: 'Found this session',
    knownReciters: 'Reciters I know',
    close: 'Close',
    maybeTag: 'Maybe',
    searchReciter: 'Search (Arabic or Latin letters)',
    noReciterFound: 'No reciter with this name',

    welcomeTitle: 'Welcome to Qari Finder',
    welcomeDesc: 'Hold your phone near a Quran recitation. In about 10 seconds the app tells you who is reciting, if the reciter is in its list.',
    privacyTitle: 'Private by design',
    privacyDesc: 'The sound is analysed on your device and never leaves it. Nothing is recorded or stored.',
    getStarted: 'Start',

    micDenied: 'Microphone access was refused',
    errorGeneric: 'Something went wrong. Try again.',
    downloadFailed: 'Download failed',
    downloadFailedHint: 'The voice model is downloaded once. Connect to the internet and try again. After that the app works offline.',
    noAudio: 'No sound from the microphone',
    noAudioHint: 'Close other apps that use the microphone and try again.',

    install: 'Install app',
    installPrompt: 'Install Qari Finder to use it offline.',
    notNow: 'Not now',
    newUpdate: 'A new version is available.',
    refresh: 'Update',
    dismiss: 'Later',
    privacy: 'Privacy',
    source: 'Source code',
    hearMore: 'Hear more',
    share: 'Share',
    copied: 'Copied',
    shareFound: 'I just heard {name}, found with Qari Finder',
    shareMaybe: 'Maybe {name}? Asked Qari Finder',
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
        firstDownload: 'أول استخدام: جارٍ تنزيل نموذج الصوت ({mb} ميغابايت). بعد ذلك يعمل التطبيق بدون إنترنت.',
        ready: 'جاهز',
        holdNear: 'قرّب هاتفك من صوت التلاوة',
        listening: 'جارٍ الاستماع…',
        thinking: 'جارٍ التحقق…',
        matchFound: 'تم التعرف على القارئ',
        notInList: 'ليس في قائمتي',
        notInListHint: 'لا أذكر اسماً إلا إذا كنت متأكداً. هذا الصوت لا يطابق قارئاً أعرفه بما يكفي. التلاوة المجوّدة البطيئة أصعب عليّ.',
        noVoice: 'لا أسمع تلاوة',
        noVoiceHint: 'اقترب من مصدر الصوت وحاول مرة أخرى.',
        unsure: 'لست متأكداً',
        maybe: 'ربما، لست متأكداً',
        micCleaned: 'متصفحك ينقّي صوت الميكروفون، لذا قد تكون الإجابات أضعف. قد يعمل متصفح آخر بشكل أفضل.',
        unsureHint: 'اقترب من مصدر الصوت وحاول مرة أخرى. إن لم ينجح ذلك، فقد لا يكون هذا القارئ في قائمتي.',
        secondsLeft: 'ثوانٍ متبقية',

        historyTitle: 'تم التعرف عليهم في هذه الجلسة',
        knownReciters: 'القرّاء الذين أعرفهم',
        close: 'إغلاق',
        maybeTag: 'ربما',
        searchReciter: 'بحث (بالعربية أو باللاتينية)',
        noReciterFound: 'لا يوجد قارئ بهذا الاسم',

        welcomeTitle: 'مرحباً بك في قارئ فايندر',
        welcomeDesc: 'قرّب هاتفك من تلاوة للقرآن. خلال نحو 10 ثوانٍ يخبرك التطبيق من القارئ، إذا كان في قائمته.',
        privacyTitle: 'الخصوصية أولاً',
        privacyDesc: 'يُحلَّل الصوت على جهازك ولا يغادره أبداً. لا يُسجَّل شيء ولا يُحفظ.',
        getStarted: 'ابدأ',

        micDenied: 'تم رفض الوصول إلى الميكروفون',
        errorGeneric: 'حدث خطأ. حاول مرة أخرى.',
        downloadFailed: 'تعذّر التنزيل',
        downloadFailedHint: 'يُنزَّل نموذج الصوت مرة واحدة. اتصل بالإنترنت وحاول مرة أخرى. بعد ذلك يعمل التطبيق بدون إنترنت.',
        noAudio: 'لا يصل صوت من الميكروفون',
        noAudioHint: 'أغلق التطبيقات الأخرى التي تستخدم الميكروفون وحاول مرة أخرى.',

        install: 'تثبيت التطبيق',
        installPrompt: 'ثبّت قارئ فايندر لاستخدامه بدون إنترنت.',
        notNow: 'ليس الآن',
        newUpdate: 'يوجد إصدار جديد.',
        refresh: 'تحديث',
        dismiss: 'لاحقاً',
        privacy: 'الخصوصية',
        source: 'الشيفرة المصدرية',
        hearMore: 'استمع إلى المزيد',
        share: 'مشاركة',
        copied: 'تم النسخ',
        shareFound: 'سمعت الآن {name}، عرفته عبر تطبيق قارئ فايندر',
        shareMaybe: 'ربما {name}؟ سألت تطبيق قارئ فايندر',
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
        firstDownload: 'Première utilisation : téléchargement du modèle vocal ({mb} Mo). Ensuite l\'application fonctionne hors ligne.',
        ready: 'Prêt',
        holdNear: 'Approchez votre téléphone de la récitation',
        listening: 'Écoute en cours…',
        thinking: 'Vérification…',
        matchFound: 'Récitateur trouvé',
        notInList: 'Pas dans ma liste',
        notInListHint: 'Je ne donne un nom que si je suis sûr. Cette voix ne correspond pas assez à un récitateur que je connais. La récitation lente et mélodique (Mujawwad) est plus difficile pour moi.',
        noVoice: 'Je n\'entends pas de récitation',
        noVoiceHint: 'Rapprochez-vous du son et réessayez.',
        unsure: 'Pas sûr',
        maybe: 'Peut-être, pas sûr',
        micCleaned: 'Votre navigateur nettoie le son du micro, les réponses peuvent être moins bonnes. Un autre navigateur peut faire mieux.',
        unsureHint: 'Rapprochez-vous du son et réessayez. Si cela échoue encore, ce récitateur n\'est peut-être pas dans ma liste.',
        secondsLeft: 'secondes restantes',

        historyTitle: 'Trouvés pendant cette session',
        knownReciters: 'Récitateurs que je connais',
        close: 'Fermer',
        maybeTag: 'Peut-être',
        searchReciter: 'Chercher (arabe ou latin)',
        noReciterFound: 'Aucun récitateur avec ce nom',

        welcomeTitle: 'Bienvenue dans Qari Finder',
        welcomeDesc: 'Approchez votre téléphone d\'une récitation du Coran. En 10 secondes environ, l\'application vous dit qui récite, si le récitateur est dans sa liste.',
        privacyTitle: 'Privé par conception',
        privacyDesc: 'Le son est analysé sur votre appareil et ne le quitte jamais. Rien n\'est enregistré ni conservé.',
        getStarted: 'Commencer',

        micDenied: 'L\'accès au microphone a été refusé',
        errorGeneric: 'Une erreur est survenue. Réessayez.',
        downloadFailed: 'Échec du téléchargement',
        downloadFailedHint: 'Le modèle vocal se télécharge une seule fois. Connectez-vous à Internet et réessayez. Ensuite, l\'application fonctionne hors ligne.',
        noAudio: 'Aucun son du microphone',
        noAudioHint: 'Fermez les autres applications qui utilisent le microphone et réessayez.',

        install: 'Installer l\'application',
        installPrompt: 'Installez Qari Finder pour l\'utiliser hors ligne.',
        notNow: 'Pas maintenant',
        newUpdate: 'Une nouvelle version est disponible.',
        refresh: 'Mettre à jour',
        dismiss: 'Plus tard',
        privacy: 'Confidentialité',
        source: 'Code source',
        hearMore: 'Écouter plus',
        share: 'Partager',
        copied: 'Copié',
        shareFound: "Je viens d'écouter {name}, trouvé avec Qari Finder",
        shareMaybe: 'Peut-être {name} ? Demandé à Qari Finder',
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
        firstDownload: 'Primer uso: descargando el modelo de voz ({mb} MB). Después la aplicación funciona sin conexión.',
        ready: 'Listo',
        holdNear: 'Acerca tu teléfono a la recitación',
        listening: 'Escuchando…',
        thinking: 'Comprobando…',
        matchFound: 'Recitador encontrado',
        notInList: 'No está en mi lista',
        notInListHint: 'Solo doy un nombre cuando estoy seguro. Esta voz no coincide lo suficiente con un recitador que conozco. La recitación lenta y melódica (Mujawwad) me resulta más difícil.',
        noVoice: 'No oigo ninguna recitación',
        noVoiceHint: 'Acércate al sonido e inténtalo de nuevo.',
        unsure: 'No estoy seguro',
        maybe: 'Quizás, no estoy seguro',
        micCleaned: 'Tu navegador limpia el sonido del micrófono, así que las respuestas pueden ser peores. Otro navegador puede ir mejor.',
        unsureHint: 'Acércate al sonido e inténtalo de nuevo. Si sigue sin funcionar, puede que este recitador no esté en mi lista.',
        secondsLeft: 'segundos restantes',

        historyTitle: 'Encontrados en esta sesión',
        knownReciters: 'Recitadores que conozco',
        close: 'Cerrar',
        maybeTag: 'Quizás',
        searchReciter: 'Buscar (árabe o latino)',
        noReciterFound: 'Ningún recitador con este nombre',

        welcomeTitle: 'Bienvenido a Qari Finder',
        welcomeDesc: 'Acerca tu teléfono a una recitación del Corán. En unos 10 segundos la aplicación te dice quién recita, si el recitador está en su lista.',
        privacyTitle: 'Privado por diseño',
        privacyDesc: 'El sonido se analiza en tu dispositivo y nunca sale de él. No se graba ni se guarda nada.',
        getStarted: 'Empezar',

        micDenied: 'Se rechazó el acceso al micrófono',
        errorGeneric: 'Algo salió mal. Inténtalo de nuevo.',
        downloadFailed: 'Error de descarga',
        downloadFailedHint: 'El modelo de voz se descarga una sola vez. Conéctate a internet e inténtalo de nuevo. Después, la app funciona sin conexión.',
        noAudio: 'El micrófono no envía sonido',
        noAudioHint: 'Cierra las otras apps que usan el micrófono e inténtalo de nuevo.',

        install: 'Instalar la aplicación',
        installPrompt: 'Instala Qari Finder para usarlo sin conexión.',
        notNow: 'Ahora no',
        newUpdate: 'Hay una nueva versión disponible.',
        refresh: 'Actualizar',
        dismiss: 'Más tarde',
        privacy: 'Privacidad',
        source: 'Código fuente',
        hearMore: 'Escuchar más',
        share: 'Compartir',
        copied: 'Copiado',
        shareFound: 'Acabo de escuchar a {name}, encontrado con Qari Finder',
        shareMaybe: '¿Quizás {name}? Preguntado a Qari Finder',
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
        firstDownload: 'Primo utilizzo: download del modello vocale ({mb} MB). Poi l\'app funziona offline.',
        ready: 'Pronto',
        holdNear: 'Avvicina il telefono alla recitazione',
        listening: 'In ascolto…',
        thinking: 'Verifica…',
        matchFound: 'Recitatore trovato',
        notInList: 'Non è nella mia lista',
        notInListHint: 'Do un nome solo quando sono sicuro. Questa voce non corrisponde abbastanza a un recitatore che conosco. La recitazione lenta e melodica (Mujawwad) è più difficile per me.',
        noVoice: 'Non sento nessuna recitazione',
        noVoiceHint: 'Avvicinati al suono e riprova.',
        unsure: 'Non sono sicuro',
        maybe: 'Forse, non sono sicuro',
        micCleaned: 'Il tuo browser pulisce il suono del microfono, quindi le risposte possono essere meno buone. Un altro browser può fare meglio.',
        unsureHint: 'Avvicinati al suono e riprova. Se ancora non funziona, forse questo recitatore non è nella mia lista.',
        secondsLeft: 'secondi rimanenti',

        historyTitle: 'Trovati in questa sessione',
        knownReciters: 'Recitatori che conosco',
        close: 'Chiudi',
        maybeTag: 'Forse',
        searchReciter: 'Cerca (arabo o latino)',
        noReciterFound: 'Nessun recitatore con questo nome',

        welcomeTitle: 'Benvenuto in Qari Finder',
        welcomeDesc: 'Avvicina il telefono a una recitazione del Corano. In circa 10 secondi l\'app ti dice chi sta recitando, se il recitatore è nella sua lista.',
        privacyTitle: 'Privato per progettazione',
        privacyDesc: 'Il suono viene analizzato sul tuo dispositivo e non lo lascia mai. Nulla viene registrato o conservato.',
        getStarted: 'Inizia',

        micDenied: 'Accesso al microfono negato',
        errorGeneric: 'Qualcosa è andato storto. Riprova.',
        downloadFailed: 'Download non riuscito',
        downloadFailedHint: 'Il modello vocale si scarica una sola volta. Connettiti a internet e riprova. Dopo, l\'app funziona offline.',
        noAudio: 'Nessun suono dal microfono',
        noAudioHint: 'Chiudi le altre app che usano il microfono e riprova.',

        install: 'Installa l\'app',
        installPrompt: 'Installa Qari Finder per usarlo offline.',
        notNow: 'Non ora',
        newUpdate: 'È disponibile una nuova versione.',
        refresh: 'Aggiorna',
        dismiss: 'Più tardi',
        privacy: 'Privacy',
        source: 'Codice sorgente',
        hearMore: 'Ascolta altro',
        share: 'Condividi',
        copied: 'Copiato',
        shareFound: 'Ho appena ascoltato {name}, trovato con Qari Finder',
        shareMaybe: 'Forse {name}? Chiesto a Qari Finder',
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
