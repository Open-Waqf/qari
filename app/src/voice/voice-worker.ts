/// <reference lib="webworker" />
/** Runs the voice model off the main thread so the interface stays smooth while listening. */
import * as ort from 'onnxruntime-web/wasm';
import runtimeUrl from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import {Embedder} from './embedder';

ort.env.wasm.numThreads = 1; // threads need special server headers; one thread measured the same on a phone

const CACHE_PREFIX = 'qari-voice-';
const CACHE_NAME = CACHE_PREFIX + __ASSET_VERSION__;
/** Start of the error message of a failed download (read by voice-engine.ts). */
const DOWNLOAD_ERROR = 'DOWNLOAD_FAILED';

/**
 * Downloads a big file once and keeps it on the device, so the app works offline afterwards.
 * keep=false (the Android app, where the files are already on the device) reads it directly.
 */
async function getFile(url: string, keep: boolean): Promise<ArrayBuffer> {
    const cache = keep && 'caches' in self ? await caches.open(CACHE_NAME).catch(() => null) : null;
    const hit = await cache?.match(url);
    if (hit) return hit.arrayBuffer();
    // A failed download is told apart from other errors, so the page can say "connect to the internet once".
    const res = await fetch(url).catch(e => {
        throw new Error(`${DOWNLOAD_ERROR} ${url}: ${e}`);
    });
    if (!res.ok) throw new Error(`${DOWNLOAD_ERROR} ${url} (${res.status})`);
    const data = await readWithProgress(res, keep).catch(e => {
        throw new Error(`${DOWNLOAD_ERROR} ${url}: ${e}`);
    });
    // a full disk must not stop the listen: the copy is only for next time
    await cache?.put(url, new Response(data.slice(0), {headers: {'Content-Type': 'application/octet-stream'}})).catch(() => undefined);
    return data;
}

let downloaded = 0;
let lastReport = 0;

/** Reads a download piece by piece and tells the page how many bytes have arrived so far. */
async function readWithProgress(res: Response, report: boolean): Promise<ArrayBuffer> {
    const reader = report ? res.body?.getReader() : undefined;
    if (!reader) return res.arrayBuffer();
    const parts: Uint8Array[] = [];
    let size = 0;
    for (; ;) {
        const {done, value} = await reader.read();
        if (done) break;
        parts.push(value);
        size += value.length;
        downloaded += value.length;
        if (Date.now() - lastReport > 200) {
            lastReport = Date.now();
            self.postMessage({type: 'progress', loaded: downloaded});
        }
    }
    const out = new Uint8Array(size);
    let at = 0;
    for (const p of parts) {
        out.set(p, at);
        at += p.length;
    }
    return out.buffer;
}

/** Removes copies kept by older versions (and the model cache of the first app version). */
async function dropOldCopies() {
    if (!('caches' in self)) return;
    for (const name of await caches.keys()) {
        if ((name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME) || name === 'models-cache') await caches.delete(name);
    }
}

async function createEmbedder(keep: boolean): Promise<Embedder> {
    downloaded = 0; // a retry after a failed download starts the percent again from 0
    const [runtime, model] = await Promise.all([
        getFile(runtimeUrl, keep),
        getFile('/models/voice.onnx', keep),
    ]);
    ort.env.wasm.wasmBinary = runtime;
    const embedder = await Embedder.create(ort as any, new Uint8Array(model));
    void dropOldCopies().catch(() => undefined);
    return embedder;
}

let embedder: Promise<Embedder> | null = null;

self.onmessage = async (e: MessageEvent<{ id: number; type: 'load' | 'embed'; audio?: Float32Array; keep?: boolean }>) => {
    const {id, type, audio, keep} = e.data;
    try {
        if (type === 'load') embedder ??= createEmbedder(keep !== false);
        if (!embedder) throw new Error('voice model not loaded');
        const ready = await embedder;
        if (type === 'load') return self.postMessage({id});
        const embedding = await ready.embed(audio!);
        self.postMessage({id, embedding}, [embedding.buffer]);
    } catch (err) {
        if (type === 'load') embedder = null; // allow a retry
        self.postMessage({id, error: String(err)});
    }
};
