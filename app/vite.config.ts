import {createHash} from 'node:crypto';
import {readFileSync, statSync} from 'node:fs';
import {resolve} from 'node:path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import pkg from './package.json' with {type: 'json'};
import ortPkg from './node_modules/onnxruntime-web/package.json' with {type: 'json'};

const LANG_PAGES = ['ar', 'fr', 'es', 'it'];
// Names the on-device copy of the voice model and its runtime; a new model or runtime gives a new name.
const modelHash = createHash('sha256').update(readFileSync(resolve(import.meta.dirname, 'public/models/voice.onnx'))).digest('hex').slice(0, 12);

// What a first visit downloads once (voice model + WebAssembly runtime), to show progress.
const assetBytes = statSync(resolve(import.meta.dirname, 'public/models/voice.onnx')).size
    + statSync(resolve(import.meta.dirname, 'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm')).size;

export default defineConfig({
    define: {
        '__APP_VERSION__': JSON.stringify(pkg.version),
        '__ASSET_BYTES__': String(assetBytes),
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
