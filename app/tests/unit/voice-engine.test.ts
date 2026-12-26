/**
 * The listen engine with a fake microphone and a fake voice model: it must never leave the microphone open
 * and never wait forever.
 */
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

const mic = vi.hoisted(() => ({
    open: false,
    feed: null as ((chunk: Float32Array) => void) | null,
    allow: null as (() => void) | null,
}));

vi.mock('../../src/core/audio-manager', () => ({
    audioManager: {
        // like the real one: the promise ends when the user answers the permission question
        start: (onData: (chunk: Float32Array) => void, onOpen?: () => void) => new Promise<void>(resolve => {
            mic.allow = () => {
                mic.open = true;
                mic.feed = onData;
                onOpen?.();
                resolve();
            };
        }),
        stop: () => {
            mic.open = false;
            mic.feed = null;
        },
    },
}));
vi.hoisted(() => Object.assign(globalThis, {__ASSET_BYTES__: 28_000_000, __DOWNLOAD_BYTES__: 16_000_000})); // set by Vite in the app
vi.mock('../../src/core/platform-service', () => ({platform: {isWeb: true, isNative: false}}));

import {ListenCancelled, NoAudio, voiceEngine} from '../../src/voice/voice-engine';
import {type VoiceprintFile, Voiceprints} from '../../src/voice/voiceprints';

const file: VoiceprintFile = {
    version: 1, model: 'test', dim: 3, threshold: 0.6,
    reciters: [{id: 'a', en: 'A', ar: 'ا'}, {id: 'b', en: 'B', ar: 'ب'}],
    prints: [{r: 0, src: 's', phone: false}, {r: 1, src: 's', phone: false}],
    data: btoa(String.fromCharCode(...new Uint8Array(new Float32Array([1, 0, 0, 0, 1, 0]).buffer))),
};

/** A fake model worker: answers every embed with reciter A's voice, unless told to stay silent. */
function fakeWorker(silent = false) {
    return {
        onmessage: null as ((e: { data: unknown }) => void) | null,
        terminate() {
        },
        postMessage(msg: { id: number }) {
            if (!silent) queueMicrotask(() => this.onmessage?.({data: {id: msg.id, embedding: Float32Array.of(1, 0, 0)}}));
        },
    };
}

function ready(silent = false) {
    const e = voiceEngine as any;
    e.voiceprints = new Voiceprints(file);
    e.worker = fakeWorker(silent);
    // the real engine sets this up in doLoad(); here the model is "already loaded"
    e.worker.onmessage = (m: { data: { id: number; embedding?: Float32Array } }) => {
        const call = e.calls.get(m.data.id);
        e.calls.delete(m.data.id);
        call?.resolve(m.data.embedding);
    };
    e.loading = Promise.resolve();
    e.ready = true;
}

const tick = () => new Promise(r => setTimeout(r, 0));

beforeEach(() => {
    mic.open = false;
    mic.feed = null;
    mic.allow = null;
});
afterEach(() => vi.useRealTimers());

describe('voice engine', () => {
    it('names the reciter after 10 s of sound and closes the microphone', async () => {
        ready();
        const listen = voiceEngine.listen(() => undefined);
        await tick();
        mic.allow!();
        await tick();
        for (let i = 0; i < 40 && mic.feed; i++) mic.feed(new Float32Array(4096).map((_, j) => 0.1 * Math.sin(j / 5) * Math.max(0, Math.sin(j / 1000))));
        const r = await listen;
        expect(r.match?.id).toBe('a');
        expect(mic.open).toBe(false);
    });

    it('closes the microphone when Stop is pressed while the permission question is still open', async () => {
        ready();
        const listen = voiceEngine.listen(() => undefined);
        await tick();
        voiceEngine.cancel();
        await expect(listen).rejects.toBeInstanceOf(ListenCancelled);
        mic.allow!(); // the user answers "allow" after Stop
        await tick();
        expect(mic.open).toBe(false);
    });

    it('gives up with "no sound" when the microphone sends nothing for 5 s', async () => {
        vi.useFakeTimers();
        ready();
        const listen = voiceEngine.listen(() => undefined);
        const caught = listen.catch(e => e);
        await vi.advanceTimersByTimeAsync(0);
        mic.allow!();
        await vi.advanceTimersByTimeAsync(5100);
        expect(await caught).toBeInstanceOf(NoAudio);
        expect(mic.open).toBe(false);
    });

    it('waits for the user to answer the permission question, however long it takes', async () => {
        vi.useFakeTimers();
        ready();
        const listen = voiceEngine.listen(() => undefined);
        const caught = listen.catch(e => e);
        await vi.advanceTimersByTimeAsync(60_000); // before the fix the listen ended here, after 45 s
        mic.allow!();
        await vi.advanceTimersByTimeAsync(0);
        for (let i = 0; i < 40 && mic.feed; i++) mic.feed(new Float32Array(4096).map((_, j) => 0.1 * Math.sin(j / 5) * Math.max(0, Math.sin(j / 1000))));
        await vi.advanceTimersByTimeAsync(0);
        expect((await caught).match?.id).toBe('a');
        expect(mic.open).toBe(false);
    });

    it('gives up instead of waiting forever when the voice model never answers', async () => {
        vi.useFakeTimers();
        ready(true);
        const listen = voiceEngine.listen(() => undefined);
        const caught = listen.catch(e => e);
        await vi.advanceTimersByTimeAsync(0);
        mic.allow!();
        await vi.advanceTimersByTimeAsync(0);
        for (let i = 0; i < 40 && mic.feed; i++) mic.feed(new Float32Array(4096).fill(0.1));
        await vi.advanceTimersByTimeAsync(46_000);
        expect(await caught).toBeInstanceOf(NoAudio);
        expect(mic.open).toBe(false);
    });

    it('fails every waiting call when the model worker crashes', async () => {
        ready(true);
        const e = voiceEngine as any;
        const pending = e.call('embed', new Float32Array(10));
        e.dropWorker(new Error('crash'));
        await expect(pending).rejects.toThrow('crash');
        expect(e.ready).toBe(false);
    });
});
