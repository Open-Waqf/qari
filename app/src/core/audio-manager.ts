import {platform} from "./platform-service";
import {type AppStatePayload, EVENTS} from "./events";
import {CLEANING_OFF, ensureRawMic, type MicInfo} from "./raw-mic";

export class AudioManager {
    private static instance: AudioManager;

    // Nodes
    private _context: AudioContext | null = null;
    public analyser: AnalyserNode | null = null;
    public worklet: AudioWorkletNode | null = null;
    private _stream: MediaStream | null = null;

    // State
    private isModuleLoaded = false;
    public isRunning = false;
    /** What the browser really applied to the last opened microphone (see raw-mic.ts). */
    public micInfo: MicInfo | null = null;

    // Configuration
    private config = {
        targetSampleRate: 16000,
        workletPath: "/processors/resampler-processor.js",
        latencyHint: (platform.isNative ? "playback" : "interactive") as AudioContextLatencyCategory
    };

    public onDataReceived: ((data: Float32Array) => void) | null = null;

    private constructor() {
        window.addEventListener(EVENTS.APP_STATE_CHANGE, (e: Event) => {
            const {isActive} = (e as CustomEvent<AppStatePayload>).detail;
            if (!isActive) {
                this.stop();
            }
        });

        // Handle hardware plug/unplug (e.g., AirPods connecting)
        navigator.mediaDevices?.addEventListener('devicechange', () => {
            if (this.isRunning) {
                // Briefly stop and restart to grab the new default microphone
                this.stop();
                setTimeout(() => {
                    if (this.onDataReceived) this.start(this.onDataReceived);
                }, 500);
            }
        });
    }

    static getInstance() {
        return this.instance || (this.instance = new AudioManager());
    }

    get sampleRate(): number {
        return this._context ? this._context.sampleRate : 0;
    }

    // Lazy Getter for Context
    get context(): AudioContext {
        if (!this._context) {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            this._context = new AudioContextClass({
                latencyHint: this.config.latencyHint,
            });
            this.analyser = this._context.createAnalyser();
        }
        return this._context;
    }

    async start(onDataReceived: (data: Float32Array) => void) {
        this.onDataReceived = onDataReceived;

        if (this.isRunning) {
            return;
        }

        try {
            // 1. Stream Acquisition
            // No 'sampleRate' constraint: the hardware runs at its own rate (44.1/48 kHz)
            // and the worklet resamples. A constraint fails on some phones.
            this._stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    channelCount: 1,

                    // Raw microphone: the voiceprints were measured without phone-call processing
                    ...CLEANING_OFF,
                }
            });

            const track = this._stream.getAudioTracks()[0];
            // Some browsers ignore the request above: check, and ask the open microphone again.
            this.micInfo = await ensureRawMic(track);
            const settings = track.getSettings();
            const trackSr = (settings as any).sampleRate as number | undefined;


            track.onended = () => {
                this.stop();
                // Tell the UI to switch to "Paused" state
                window.dispatchEvent(new CustomEvent(EVENTS.APP_STATE_CHANGE, {
                    detail: {isActive: false}
                }));
            };

            // 2. Context Reconciliation
            if (this._context && trackSr && this._context.sampleRate !== trackSr) {
                await this._context.close();
                this._context = null;
                this.isModuleLoaded = false;
            }

            // 3. Context Creation
            if (!this._context) {
                const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                this._context = new AudioContextClass({
                    latencyHint: this.config.latencyHint,
                    // Match the mic exactly to prevent OS-level resampling glitches
                    ...(trackSr ? {sampleRate: trackSr} : {})
                });
                this.analyser = this._context.createAnalyser();
            }

            if (this._context.state === "suspended") {
                await this._context.resume();
            }

            // 4. Worklet Injection
            if (!this.isModuleLoaded) {
                await this._context.audioWorklet.addModule(this.config.workletPath);
                this.isModuleLoaded = true;
            }

            // 5. Build Graph
            const source = this._context.createMediaStreamSource(this._stream);

            if (this.worklet) {
                this.worklet.disconnect();
                this.worklet = null;
            }

            this.worklet = new AudioWorkletNode(this._context, "resampler-processor");
            this.worklet.port.onmessage = (e) => this.onDataReceived?.(e.data);

            // Graph: Source -> Analyser -> Worklet -> Mute -> Dest
            source.connect(this.analyser!);
            source.connect(this.worklet);

            const mute = this._context.createGain();
            mute.gain.value = 0;
            this.worklet.connect(mute).connect(this._context.destination);

            this.isRunning = true;
        } catch (error) {
            this.stop();
            throw error;
        }
    }

    stop() {
        if (this.worklet) {
            this.worklet.disconnect();
            this.worklet = null;
        }
        if (this._stream) {
            this._stream.getTracks().forEach(t => t.stop());
            this._stream = null;
        }
        if (this._context) {
            void this._context.close().catch(() => undefined);
            this._context = null;
            this.analyser = null;
        }
        this.isRunning = false;
        this.isModuleLoaded = false;
    }
}

export const audioManager = AudioManager.getInstance();