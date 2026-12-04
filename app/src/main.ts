import './index.css';
import './components/qari-app';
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
