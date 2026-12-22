import './index.css';
import './components/qari-app';
import {EVENTS} from './core/events';
import {i18n} from './core/i18n';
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

// The text under the app is for the website. The Android app does not carry it, and a page shows it
// only while the app is in that page's language ("/" follows the browser language).
const about = document.getElementById('about');
if (about && platform.isNative) about.remove();
else if (about) {
    const match = () => { about.hidden = about.lang !== i18n.currentLang; };
    window.addEventListener(EVENTS.LANG_CHANGE, match);
    match();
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
