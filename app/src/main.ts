import './index.css';
import './components/qari-app';
import {EVENTS} from './core/events';
import {i18n, langFromPath} from './core/i18n';
import {langPath} from './core/langs';
import {platform} from './core/platform-service';
import {registerSW} from 'virtual:pwa-register';

/** The Android app ships its files inside the package: a service worker there would only get in the way. */
async function removeServiceWorkers() {
    if (!('serviceWorker' in navigator)) return;
    const regs = await navigator.serviceWorker.getRegistrations();
    if (!regs.length) return;
    await Promise.all(regs.map(r => r.unregister()));
    if ('caches' in window) await Promise.all((await caches.keys()).map(k => caches.delete(k)));
    if (!sessionStorage.getItem('sw_purged_once')) {
        sessionStorage.setItem('sw_purged_once', '1');
        location.reload();
    }
}

// Each language has its own page. When the app opens in another language than the page's (a saved
// choice, or the browser language on "/"), the website goes to that language's page, so the address
// and the text under the app match what the visitor reads. The Android app has one page only.
const pageLang = langFromPath(location.pathname);
const moving = platform.isWeb && !!pageLang && pageLang !== i18n.currentLang;
if (moving) location.replace(langPath(i18n.currentLang) + location.search + location.hash);

// The text under the app is for the website. The Android app does not carry it. When the visitor
// picks another language in the settings, the text of that language's page takes its place (the
// pages are kept on the device with the app, so this works offline). If it cannot be read, the
// text hides: better no text than a text in another language than the app.
const about = document.getElementById('about');
if (about && platform.isNative) about.remove();
else if (about && !moving) {
    const match = async () => {
        const lang = i18n.currentLang;
        about.hidden = about.lang !== lang;
        if (!about.hidden) return;
        try {
            const res = await fetch(langPath(lang));
            if (!res.ok) return;
            const other = new DOMParser().parseFromString(await res.text(), 'text/html').getElementById('about');
            // the visitor may have picked yet another language while this one was loading
            if (!other || other.lang !== lang || i18n.currentLang !== lang) return;
            about.innerHTML = other.innerHTML;
            about.lang = lang;
            about.hidden = false;
        } catch {
            // stays hidden
        }
    };
    window.addEventListener(EVENTS.LANG_CHANGE, match);
    void match();
}

if (platform.isWeb) {
    const updateSW = registerSW({
        onNeedRefresh() {
            document.getElementById('pwa-toast')?.classList.add('show');
        },
    });
    document.addEventListener('click', e => {
        const target = e.target as HTMLElement;
        if (target.closest('#pwa-refresh')) void updateSW(true);
        if (target.closest('#pwa-close')) document.getElementById('pwa-toast')?.classList.remove('show');
    });
} else {
    void removeServiceWorkers();
}

// settings of the first app version that nothing reads any more
for (const key of ['qari_noise_floor', 'qari_debug_mode']) localStorage.removeItem(key);

const appRoot = document.querySelector<HTMLDivElement>('#app');
if (appRoot && !appRoot.querySelector('qari-app')) appRoot.appendChild(document.createElement('qari-app'));
