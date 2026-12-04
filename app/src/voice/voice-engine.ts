import {audioManager} from '../core/audio-manager';
import {platform} from '../core/platform-service';
import {ListenSession, type ListenResult} from './listen-session';
import {type Reciter, type VoiceprintFile, Voiceprints} from './voiceprints';

/** Thrown by listen() when the listen was stopped before it finished. */
export class ListenCancelled extends Error {
}

/** Loads the model and the reciter list once, then runs listens: microphone in, a name or "not in my list" out. */
class VoiceEngine {
    private worker: Worker | null = null;
    private voiceprints: Voiceprints | null = null;
    private loadingList: Promise<Reciter[]> | null = null;
    private loading: Promise<void> | null = null;
    /** True once the model is in memory: a listen then starts at once. */
    ready = false;
    /** Size of the one-time download (voice model and its runtime), in megabytes. */
    readonly downloadMb = Math.round(__ASSET_BYTES__ / 1e6);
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
        }
        await this.call('load');
        this.ready = true;
    }

    private call(type: 'load' | 'embed', audio?: Float32Array): Promise<any> {
        return new Promise((resolve, reject) => {
            const id = this.nextId++;
            this.calls.set(id, {resolve, reject});
            this.worker!.postMessage({id, type, audio, keep: platform.isWeb}, audio ? [audio.buffer] : []);
        });
    }

    /** Listens once (about 10 s). onProgress gets 0..1 while the microphone is open. */
    async listen(onProgress: (p: number) => void): Promise<ListenResult> {
        await this.load();
        this.cancel();
        const session = new ListenSession(chunk => this.call('embed', chunk), this.voiceprints!);
        let cancelled = false;
        await new Promise<void>((resolve, reject) => {
            this.cancelCurrent = () => {
                cancelled = true;
                reject(new ListenCancelled());
            };
            audioManager.start(chunk => {
                if (cancelled || session.isFull) return;
                const full = session.push(chunk);
                onProgress(session.progress);
                if (full) resolve();
            }).then(() => {
                // stopped while the permission question was still open: close the microphone that just opened
                if (cancelled) audioManager.stop();
            }, reject);
        }).finally(() => {
            this.cancelCurrent = null;
            audioManager.stop();
        });
        return session.finish();
    }

    /** Stops a listen in progress; its promise rejects with ListenCancelled. */
    cancel() {
        this.cancelCurrent?.();
    }
}

export const voiceEngine = new VoiceEngine();
