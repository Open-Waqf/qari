import {createHash} from 'node:crypto';
import {readFileSync, statSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import pkg from './package.json' with {type: 'json'};
import ortPkg from './node_modules/onnxruntime-web/package.json' with {type: 'json'};

const LANG_PAGES = ['ar', 'fr', 'es', 'it', 'id', 'ur', 'tr', 'bn', 'fa', 'ms'];
// Names the on-device copy of the voice model and its runtime; a new model or runtime gives a new name.
const modelHash = createHash('sha256').update(readFileSync(resolve(import.meta.dirname, 'public/models/voice.onnx'))).digest('hex').slice(0, 12);

// What a first visit downloads once: the voice model and the WebAssembly runtime.
const BIG_FILES = ['public/models/voice.onnx', 'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm']
    .map(f => resolve(import.meta.dirname, f));
// Their unpacked size: the progress bar counts these bytes (the browser unpacks while it reads).
const assetBytes = BIG_FILES.reduce((n, f) => n + statSync(f).size, 0);
// What really travels: the site sends them gzipped. Shown to the user before the download. Checked against the live
// site in December 2026: 12.31 + 3.84 MB estimated, 12.32 + 3.87 MB transferred (the unpacked size is 28 MB).
const downloadBytes = BIG_FILES.reduce((n, f) => n + gzipSync(readFileSync(f), {level: 6}).length, 0);

export default defineConfig({
    define: {
        '__APP_VERSION__': JSON.stringify(pkg.version),
        '__ASSET_BYTES__': String(assetBytes),
        '__DOWNLOAD_BYTES__': String(downloadBytes),
        '__ASSET_VERSION__': JSON.stringify(`${modelHash}-ort${ortPkg.version}`),
    },
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                ...Object.fromEntries(LANG_PAGES.map(l => [l, resolve(import.meta.dirname, `${l}/index.html`)])),
            },
        },
    },
    worker: {format: 'es'},
    plugins: [
        VitePWA({
            injectRegister: null,        // registered by hand in main.ts
            registerType: 'prompt',      // the user chooses when to update
            includeAssets: [
                'pwa/favicon.ico',
                'pwa/apple-icon-180.png',
                'pwa/masked-icon.png',
                'og-image.jpg',
            ],
            manifest: false,
            workbox: {
                cleanupOutdatedCaches: true,
                // The big files (voice model, WebAssembly runtime) are not listed here on purpose:
                // the voice worker downloads them once and keeps them itself (see voice-worker.ts).
                globPatterns: ['**/*.{js,mjs,css,html,json,webmanifest,woff2,ttf}'],
                navigateFallback: null,
            },
        })
    ]
});
