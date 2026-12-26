import {audioManager} from '../core/audio-manager';
import type {MicInfo} from '../core/raw-mic';
import {platform} from '../core/platform-service';
import {ListenSession, type ListenResult} from './listen-session';
import {type Reciter, type VoiceprintFile, Voiceprints} from './voiceprints';

/** Thrown by listen() when the listen was stopped before it finished. */
export class ListenCancelled extends Error {
}

/** The voice model could not be downloaded (first use without internet). */
export class DownloadFailed extends Error {
}

/** The microphone opened but sent no sound, or the voice model stopped answering. */
export class NoAudio extends Error {
}

/** No sound at all this long after the microphone opened: something else holds it. */
const NO_AUDIO_MS = 5000;
/** A listen takes about 10 s plus the model work; this long after the microphone opened, give up instead of waiting forever. */
const LISTEN_LIMIT_MS = 45000;

/** Loads the model and the reciter list once, then runs listens: microphone in, a name or "not in my list" out. */
class VoiceEngine {
    private worker: Worker | null = null;
    private voiceprints: Voiceprints | null = null;
    private loadingList: Promise<Reciter[]> | null = null;
    private loading: Promise<void> | null = null;
    /** True once the model is in memory: a listen then starts at once. */
    ready = false;
    /** Size of the one-time download (voice model and its runtime, as the site sends them), in megabytes. */
    readonly downloadMb = Math.round(__DOWNLOAD_BYTES__ / 1e6);
    /** Called with 0..1 while the model is downloaded for the first time. Never called once it is on the device. */
    onDownload: ((fraction: number) => void) | null = null;
    private calls = new Map<number, { resolve: (v: any) => void; reject: (e: Error) => void }>();
    private nextId = 1;
    private cancelCurrent: (() => void) | null = null;

    get reciters(): Reciter[] {
        return this.voiceprints?.reciters ?? [];
    }

    load(): Promise<void> {
        return this.loading ??= this.doLoad().catch(e => {
            this.loading = null;
            throw e;
        });
    }

    /** The reciter list alone (small file); does not load the model. */
    loadReciters(): Promise<Reciter[]> {
        return this.loadingList ??= fetch('/models/voiceprints.json').then(async res => {
            if (!res.ok) throw new Error(`voiceprints missing (${res.status})`);
            this.voiceprints = new Voiceprints(await res.json() as VoiceprintFile);
            return this.voiceprints.reciters;
        }).catch(e => {
            this.loadingList = null;
            throw e;
        });
    }

    private async doLoad() {
        await this.loadReciters();
        if (!this.worker) {
            this.worker = new Worker(new URL('./voice-worker.ts', import.meta.url), {type: 'module'});
            this.worker.onmessage = e => {
                if (e.data.type === 'progress') return void this.onDownload?.(Math.min(1, e.data.loaded / __ASSET_BYTES__));
                const call = this.calls.get(e.data.id);
                if (!call) return;
                this.calls.delete(e.data.id);
                e.data.error ? call.reject(new Error(e.data.error)) : call.resolve(e.data.embedding);
            };
            // The worker crashed (out of memory, broken file): fail every waiting call and start fresh next time.
            this.worker.onerror = e => {
                e.preventDefault();
                this.dropWorker(new Error(`voice worker failed: ${e.message}`));
            };
        }
        await this.call('load').catch(e => {
            throw String(e?.message ?? e).includes('DOWNLOAD_FAILED') ? new DownloadFailed(String(e?.message ?? e)) : e;
        });
        this.ready = true;
    }

    private dropWorker(reason: Error) {
        this.worker?.terminate();
        this.worker = null;
        this.ready = false;
        this.loading = null;
        for (const call of this.calls.values()) call.reject(reason);
        this.calls.clear();
    }

    private call(type: 'load' | 'embed', audio?: Float32Array): Promise<any> {
        return new Promise((resolve, reject) => {
            const id = this.nextId++;
            this.calls.set(id, {resolve, reject});
            this.worker!.postMessage({id, type, audio, keep: platform.isWeb}, audio ? [audio.buffer] : []);
        });
    }

    get threshold(): number {
        return this.voiceprints?.threshold ?? 0;
    }

    get lead(): number {
        return this.voiceprints?.lead ?? 0;
    }

    /** Debug mode only: keep the last listen (the sound the model was given and the full answer) in `last`. */
    keepLast = false;
    last: { audio: Float32Array; micRate: number; result: ListenResult; mic: MicInfo | null } | null = null;

    /** Listens once (at most about 10 s, less when the voice is clearly recognised). onProgress gets 0..1 while the microphone is open. */
    async listen(onProgress: (p: number) => void): Promise<ListenResult> {
        this.cancel();
        // Stop can come while the voice model is still loading (a first visit on a slow connection): it must count.
        // Before December 2026 the cancel only existed once the model was there, so the microphone opened anyway.
        let stoppedEarly = false;
        const stopEarly = () => stoppedEarly = true;
        this.cancelCurrent = stopEarly;
        try {
            await this.load();
        } finally {
            if (this.cancelCurrent === stopEarly) this.cancelCurrent = null;
        }
        if (stoppedEarly) throw new ListenCancelled();
        const session = new ListenSession(chunk => this.call('embed', chunk), this.voiceprints!);
        let cancelled = false;
        let micRate = 0;
        let noSound: ReturnType<typeof setTimeout> | undefined;
        let limit: ReturnType<typeof setTimeout> | undefined;
        let cancelThis: (() => void) | undefined;
        const result = new Promise<ListenResult>((resolve, reject) => {
            const fail = (e: Error) => {
                cancelled = true;
                reject(e);
            };
            cancelThis = () => fail(new ListenCancelled());
            this.cancelCurrent = cancelThis;
            // a clear match before the 10 s: stop listening and answer now
            void session.early.then(r => {
                if (cancelled || session.isFull) return;
                cancelled = true; // takes no more sound
                audioManager.stop();
                resolve(r);
            });
            audioManager.start(chunk => {
                if (cancelled || session.isFull) return;
                clearTimeout(noSound);
                micRate ||= audioManager.sampleRate;
                const full = session.push(chunk);
                onProgress(session.progress);
                if (!full) return;
                audioManager.stop(); // the microphone closes as soon as 10 s are heard, before the model finishes
                session.finish().then(resolve, reject);
            }, () => {
                // from here on, not before: the time the user takes to answer the permission question does not count
                if (!cancelled) limit = setTimeout(() => fail(new NoAudio('the listen took too long')), LISTEN_LIMIT_MS);
            }).then(() => {
                // stopped while the permission question was still open: close the microphone that just opened
                if (cancelled) return audioManager.stop();
                noSound = setTimeout(() => fail(new NoAudio('no sound from the microphone')), NO_AUDIO_MS);
            }, reject);
        });
        try {
            const r = await result;
            if (this.keepLast) this.last = {audio: session.audio, micRate, result: r, mic: audioManager.micInfo};
            return r;
        } finally {
            clearTimeout(noSound);
            clearTimeout(limit);
            if (this.cancelCurrent === cancelThis) this.cancelCurrent = null;
            audioManager.stop();
        }
    }

    /** Stops a listen in progress; its promise rejects with ListenCancelled. */
    cancel() {
        this.cancelCurrent?.();
    }
}

export const voiceEngine = new VoiceEngine();
