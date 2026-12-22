// The text under the app on the website, one block per language page. It is written into the page
// itself by generate-static.ts, so a search engine reads it without running the app.
// {listen}, {notInList} and {hearMore} are replaced by the app's own button texts, so the page always
// names the buttons as the app shows them. {n} is the number of reciters.
import type {Lang} from '../src/core/langs';

export interface AboutText {
    heading: string;
    intro: string;
    how: string;
    steps: [string, string, string];
    /** Added after the app's own privacy sentence. */
    noAccount: string;
    sure: string;
    sureText: string;
    questions: string;
    qa: [string, string][];
    list: string;
}

export const ABOUT: Record<Lang, AboutText> = {
    en: {
        heading: 'Find a Quran reciter by voice',
        intro: 'Qari Finder listens to a Quran recitation and tells you who is reciting. Hold your phone near the sound and press {listen}. In about 10 seconds you get the name, if the reciter is in its list.',
        how: 'How it works',
        steps: ['Play the recitation near your phone or computer.', 'Press {listen} and wait about 10 seconds.', 'Read the name. "{hearMore}" opens the reciter\'s page on mp3quran.net.'],
        noAccount: 'No account, no ads, no tracking.',
        sure: 'A name only when it is sure',
        sureText: 'If the voice does not match a reciter it knows well enough, the app says "{notInList}" and does not guess. Slow, melodic recitation (Mujawwad) is harder for it.',
        questions: 'Questions',
        qa: [
            ['Is it free?', 'Yes. Free, with no ads and no account. It is an Open Waqf app.'],
            ['Does it work without internet?', 'Yes, after the first use. The voice model is downloaded once, then the app works offline.'],
            ['Is there an Android app?', 'Yes, on Google Play. The website works on a phone or a computer too.'],
            ['My reciter is not found. Why?', 'The app knows {n} reciters today. For any other voice it answers "{notInList}".'],
        ],
        list: 'The {n} reciters it knows',
    },
    ar: {
        heading: 'اعرف اسم القارئ من صوته',
        intro: 'قارئ فايندر يستمع إلى تلاوة للقرآن ويخبرك من القارئ. قرّب هاتفك من الصوت واضغط «{listen}». خلال نحو 10 ثوانٍ يظهر لك الاسم، إذا كان القارئ في قائمته.',
        how: 'كيف يعمل',
        steps: ['شغّل التلاوة قرب هاتفك أو حاسوبك.', 'اضغط «{listen}» وانتظر نحو 10 ثوانٍ.', 'اقرأ الاسم. «{hearMore}» يفتح صفحة القارئ في mp3quran.net.'],
        noAccount: 'بلا حساب، بلا إعلانات، بلا تتبّع.',
        sure: 'لا يذكر اسماً إلا إذا كان متأكداً',
        sureText: 'إذا لم يطابق الصوت قارئاً يعرفه بما يكفي، يقول التطبيق «{notInList}» ولا يخمّن. التلاوة المجوّدة البطيئة أصعب عليه.',
        questions: 'أسئلة',
        qa: [
            ['هل هو مجاني؟', 'نعم. مجاني، بلا إعلانات وبلا حساب. وهو من تطبيقات Open Waqf.'],
            ['هل يعمل بدون إنترنت؟', 'نعم، بعد أول استخدام. يُنزَّل نموذج الصوت مرة واحدة، ثم يعمل التطبيق بدون إنترنت.'],
            ['هل يوجد تطبيق أندرويد؟', 'نعم، على Google Play. والموقع يعمل على الهاتف والحاسوب أيضاً.'],
            ['لم يجد قارئي. لماذا؟', 'يعرف التطبيق {n} قارئاً اليوم. ولأي صوت آخر يجيب «{notInList}».'],
        ],
        list: 'القرّاء الـ{n} الذين يعرفهم',
    },
    fr: {
        heading: 'Trouver un récitateur du Coran à sa voix',
        intro: 'Qari Finder écoute une récitation du Coran et vous dit qui récite. Approchez votre téléphone du son et appuyez sur {listen}. En 10 secondes environ, vous avez le nom, si le récitateur est dans sa liste.',
        how: 'Comment ça marche',
        steps: ['Lancez la récitation près de votre téléphone ou de votre ordinateur.', 'Appuyez sur {listen} et attendez environ 10 secondes.', 'Lisez le nom. « {hearMore} » ouvre la page du récitateur sur mp3quran.net.'],
        noAccount: 'Sans compte, sans publicité, sans suivi.',
        sure: 'Un nom seulement quand il est sûr',
        sureText: 'Si la voix ne correspond pas assez à un récitateur qu\'elle connaît, l\'application répond « {notInList} » et ne devine pas. La récitation lente et mélodique (Mujawwad) est plus difficile pour elle.',
        questions: 'Questions',
        qa: [
            ['Est-ce gratuit ?', 'Oui. Gratuit, sans publicité et sans compte. C\'est une application Open Waqf.'],
            ['Est-ce que ça marche sans internet ?', 'Oui, après la première utilisation. Le modèle vocal est téléchargé une seule fois, puis l\'application fonctionne hors ligne.'],
            ['Y a-t-il une application Android ?', 'Oui, sur Google Play. Le site fonctionne aussi sur un téléphone ou un ordinateur.'],
            ['Mon récitateur n\'est pas trouvé. Pourquoi ?', 'L\'application connaît {n} récitateurs aujourd\'hui. Pour toute autre voix, elle répond « {notInList} ».'],
        ],
        list: 'Les {n} récitateurs qu\'elle connaît',
    },
    es: {
        heading: 'Encuentra a un recitador del Corán por su voz',
        intro: 'Qari Finder escucha una recitación del Corán y te dice quién recita. Acerca tu teléfono al sonido y pulsa {listen}. En unos 10 segundos tienes el nombre, si el recitador está en su lista.',
        how: 'Cómo funciona',
        steps: ['Pon la recitación cerca de tu teléfono o de tu ordenador.', 'Pulsa {listen} y espera unos 10 segundos.', 'Lee el nombre. «{hearMore}» abre la página del recitador en mp3quran.net.'],
        noAccount: 'Sin cuenta, sin anuncios, sin rastreo.',
        sure: 'Un nombre solo cuando está segura',
        sureText: 'Si la voz no coincide lo suficiente con un recitador que conoce, la aplicación responde «{notInList}» y no adivina. La recitación lenta y melódica (Mujawwad) le resulta más difícil.',
        questions: 'Preguntas',
        qa: [
            ['¿Es gratis?', 'Sí. Gratis, sin anuncios y sin cuenta. Es una aplicación de Open Waqf.'],
            ['¿Funciona sin internet?', 'Sí, después del primer uso. El modelo de voz se descarga una sola vez y luego la aplicación funciona sin conexión.'],
            ['¿Hay una aplicación para Android?', 'Sí, en Google Play. El sitio web también funciona en un teléfono o en un ordenador.'],
            ['No encuentra a mi recitador. ¿Por qué?', 'La aplicación conoce {n} recitadores hoy. Para cualquier otra voz responde «{notInList}».'],
        ],
        list: 'Los {n} recitadores que conoce',
    },
    it: {
        heading: 'Trova un recitatore del Corano dalla voce',
        intro: 'Qari Finder ascolta una recitazione del Corano e ti dice chi sta recitando. Avvicina il telefono al suono e premi {listen}. In circa 10 secondi hai il nome, se il recitatore è nella sua lista.',
        how: 'Come funziona',
        steps: ['Fai partire la recitazione vicino al telefono o al computer.', 'Premi {listen} e aspetta circa 10 secondi.', 'Leggi il nome. «{hearMore}» apre la pagina del recitatore su mp3quran.net.'],
        noAccount: 'Senza account, senza pubblicità, senza tracciamento.',
        sure: 'Un nome solo quando è sicura',
        sureText: 'Se la voce non corrisponde abbastanza a un recitatore che conosce, l\'app risponde «{notInList}» e non tira a indovinare. La recitazione lenta e melodica (Mujawwad) è più difficile per lei.',
        questions: 'Domande',
        qa: [
            ['È gratis?', 'Sì. Gratis, senza pubblicità e senza account. È un\'app Open Waqf.'],
            ['Funziona senza internet?', 'Sì, dopo il primo uso. Il modello vocale si scarica una sola volta, poi l\'app funziona offline.'],
            ['C\'è un\'app per Android?', 'Sì, su Google Play. Il sito funziona anche su telefono o computer.'],
            ['Il mio recitatore non viene trovato. Perché?', 'L\'app conosce {n} recitatori oggi. Per ogni altra voce risponde «{notInList}».'],
        ],
        list: 'I {n} recitatori che conosce',
    },
    id: {
        heading: 'Temukan qari Al-Qur\'an dari suaranya',
        intro: 'Qari Finder mendengarkan bacaan Al-Qur\'an dan memberi tahu siapa yang membaca. Dekatkan ponsel Anda ke suara lalu tekan {listen}. Dalam sekitar 10 detik Anda mendapat namanya, jika qari itu ada di daftarnya.',
        how: 'Cara kerjanya',
        steps: ['Putar bacaan di dekat ponsel atau komputer Anda.', 'Tekan {listen} dan tunggu sekitar 10 detik.', 'Baca namanya. "{hearMore}" membuka halaman qari itu di mp3quran.net.'],
        noAccount: 'Tanpa akun, tanpa iklan, tanpa pelacakan.',
        sure: 'Menyebut nama hanya jika yakin',
        sureText: 'Jika suara tidak cocok dengan qari yang cukup dikenalnya, aplikasi menjawab "{notInList}" dan tidak menebak. Bacaan lambat dan berirama (mujawwad) lebih sulit baginya.',
        questions: 'Pertanyaan',
        qa: [
            ['Apakah gratis?', 'Ya. Gratis, tanpa iklan dan tanpa akun. Ini aplikasi Open Waqf.'],
            ['Apakah bekerja tanpa internet?', 'Ya, setelah pemakaian pertama. Model suara diunduh satu kali, lalu aplikasi bekerja tanpa internet.'],
            ['Apakah ada aplikasi Android?', 'Ya, di Google Play. Situs web ini juga bekerja di ponsel atau komputer.'],
            ['Qari saya tidak ditemukan. Mengapa?', 'Aplikasi mengenal {n} qari saat ini. Untuk suara lain, jawabannya "{notInList}".'],
        ],
        list: '{n} qari yang dikenalnya',
    },
    ur: {
        heading: 'آواز سے قرآن کے قاری کو پہچانیں',
        intro: 'قاری فائنڈر قرآن کی تلاوت سنتی ہے اور بتاتی ہے کہ کون تلاوت کر رہا ہے۔ اپنا فون آواز کے قریب رکھیں اور «{listen}» دبائیں۔ تقریباً 10 سیکنڈ میں نام مل جاتا ہے، اگر وہ قاری اس کی فہرست میں ہو۔',
        how: 'یہ کیسے کام کرتی ہے',
        steps: ['تلاوت اپنے فون یا کمپیوٹر کے قریب چلائیں۔', '«{listen}» دبائیں اور تقریباً 10 سیکنڈ انتظار کریں۔', 'نام پڑھیں۔ «{hearMore}» سے mp3quran.net پر قاری کا صفحہ کھلتا ہے۔'],
        noAccount: 'کوئی اکاؤنٹ نہیں، کوئی اشتہار نہیں، کوئی ٹریکنگ نہیں۔',
        sure: 'نام صرف تب جب یقین ہو',
        sureText: 'اگر آواز کسی ایسے قاری سے نہیں ملتی جسے ایپ اچھی طرح جانتی ہے تو وہ «{notInList}» کہتی ہے اور اندازہ نہیں لگاتی۔ آہستہ اور ترنم والی تلاوت (مجوّد) اس کے لیے زیادہ مشکل ہے۔',
        questions: 'سوالات',
        qa: [
            ['کیا یہ مفت ہے؟', 'جی ہاں۔ مفت، بغیر اشتہار اور بغیر اکاؤنٹ۔ یہ Open Waqf کی ایپ ہے۔'],
            ['کیا یہ انٹرنیٹ کے بغیر چلتی ہے؟', 'جی ہاں، پہلے استعمال کے بعد۔ آواز کا ماڈل ایک بار ڈاؤن لوڈ ہوتا ہے، پھر ایپ انٹرنیٹ کے بغیر چلتی ہے۔'],
            ['کیا اینڈرائیڈ ایپ ہے؟', 'جی ہاں، Google Play پر۔ ویب سائٹ فون اور کمپیوٹر پر بھی چلتی ہے۔'],
            ['میرا قاری نہیں ملا۔ کیوں؟', 'ایپ آج {n} قاریوں کو جانتی ہے۔ کسی اور آواز کے لیے وہ «{notInList}» کہتی ہے۔'],
        ],
        list: 'وہ {n} قاری جنہیں یہ جانتی ہے',
    },
    tr: {
        heading: 'Kur\'an kârîsini sesinden bulun',
        intro: 'Qari Finder bir Kur\'an tilavetini dinler ve kimin okuduğunu söyler. Telefonunuzu sese yaklaştırın ve {listen} düğmesine basın. Yaklaşık 10 saniyede ismi alırsınız, o kârî listesindeyse.',
        how: 'Nasıl çalışır',
        steps: ['Tilaveti telefonunuzun veya bilgisayarınızın yakınında çalın.', '{listen} düğmesine basın ve yaklaşık 10 saniye bekleyin.', 'İsmi okuyun. "{hearMore}" kârînin mp3quran.net sayfasını açar.'],
        noAccount: 'Hesap yok, reklam yok, izleme yok.',
        sure: 'Yalnızca eminse isim verir',
        sureText: 'Ses, yeterince iyi tanıdığı bir kârîye uymuyorsa uygulama "{notInList}" der ve tahmin yürütmez. Yavaş ve makamlı tilavet (mücevved) onun için daha zordur.',
        questions: 'Sorular',
        qa: [
            ['Ücretsiz mi?', 'Evet. Ücretsiz, reklamsız ve hesapsız. Bir Open Waqf uygulamasıdır.'],
            ['İnternetsiz çalışır mı?', 'Evet, ilk kullanımdan sonra. Ses modeli bir kez indirilir, sonra uygulama internetsiz çalışır.'],
            ['Android uygulaması var mı?', 'Evet, Google Play\'de. Web sitesi telefonda ve bilgisayarda da çalışır.'],
            ['Kârîm bulunamadı. Neden?', 'Uygulama bugün {n} kârî tanıyor. Başka her ses için "{notInList}" der.'],
        ],
        list: 'Tanıdığı {n} kârî',
    },
};
