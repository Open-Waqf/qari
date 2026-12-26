import {html, LitElement} from 'lit';
import {customElement, query, state} from 'lit/decorators.js';

import {type AppStatePayload, EVENTS} from '../core/events';
import {i18n} from '../core/i18n';
import {arabicScript, type Lang, LANG_NAMES, LANGS, langPath} from '../core/langs';
import {SITE} from '../core/seo';
import {platform} from '../core/platform-service';
import {PLAY_URL, showPlayLink} from '../core/play-link';
import {DEFAULT_LISTEN} from '../voice/listen-session';
import {audioManager} from '../core/audio-manager';
import {stillCleaned} from '../core/raw-mic';
import {DownloadFailed, ListenCancelled, NoAudio, voiceEngine} from '../voice/voice-engine';
import type {Reciter} from '../voice/voiceprints';

import './visualizer/halo-visualizer';
import './ui/listen-ring';
import './ui/match-history';
import './ui/onboarding-modal';
import './ui/reciter-list';
import './ui/status-pill';
import './ui/debug-panel';
import './ui/pwa-install-banner';
import type {DebugListen} from './ui/debug-panel';
import type {RingMode} from './ui/listen-ring';
import type {ReciterList} from './ui/reciter-list';
import {addToHistory, type HistoryEntry} from '../core/history';
import type {StatusState} from './ui/status-pill';

type Phase = 'idle' | 'loading' | 'listening' | 'thinking' | 'match' | 'maybe' | 'unsure' | 'nomatch' | 'quiet' | 'loud' | 'error';

const ONBOARDED_KEY = 'qari_has_onboarded';
/**
 * Zero-width non-joiner, put between the two coloured words of the title in Arabic script. Without it the last
 * letter of the first word is drawn as if the word went on ("قاریـ", "قارئـ"): the gap between them is only a margin.
 */
const NO_JOIN = '\u200c';
const SOURCE_URL = 'https://github.com/Open-Waqf/qari';
const PRIVACY_URL = `${SOURCE_URL}/blob/develop/PRIVACY.md`;
/** The reciter's page on mp3quran.net: free recitations, in Arabic when the app is in Arabic. */
// mp3quran.net has reciter pages in these app languages (checked December 2026); English and Italian get "eng".
const MP3QURAN_LANGS: readonly Lang[] = ['ar', 'fr', 'es', 'id', 'ur', 'tr', 'bn', 'fa'];
const pageUrl = (page: string, lang: Lang) => `https://www.mp3quran.net/${MP3QURAN_LANGS.includes(lang) ? lang : 'eng'}/${page}`;
/** Debug mode: the page was opened with ?debug=1. Shows the numbers behind each answer (see debug-panel.ts). */
const DEBUG = new URLSearchParams(location.search).get('debug') === '1';

/** True when the browser says the connection is mobile data, slow, or in data-saver mode. */
export function meteredConnection(): boolean {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; type?: string; effectiveType?: string } }).connection;
    return !!c && (c.saveData === true || c.type === 'cellular' || /(^|-)(2g|3g)$/.test(c.effectiveType ?? ''));
}

@customElement('qari-app')
export class QariApp extends LitElement {
    @state() private t = i18n.t;
    @state() private phase: Phase = 'idle';
    @state() private progress = 0;
    @state() private match: Reciter | null = null;
    /** The share text was just copied (a browser without a share menu). */
    @state() private copied = false;
    @state() private found: HistoryEntry<Reciter>[] = [];
    @state() private reciters: Reciter[] = [];
    @state() private errorMsg = '';
    @state() private errorHint = '';
    /** 0..1 while the voice model is downloaded for the first time, else null. */
    @state() private download: number | null = null;
    @state() private showOnboard = !localStorage.getItem(ONBOARDED_KEY);
    @state() private lastListen: DebugListen | null = null;
    /** The browser kept cleaning the microphone sound although asked twice (see raw-mic.ts). */
    @state() private micCleaned = false;

    @query('reciter-list') private reciterList!: ReciterList;

    /** Counts listens, so an answer that arrives after Stop is ignored. */
    private run = 0;

    // Light DOM so the global CSS applies
    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener(EVENTS.LANG_CHANGE, this.onLangChange);
        window.addEventListener(EVENTS.APP_STATE_CHANGE, this.onAppState);
        voiceEngine.onDownload = f => this.download = f;
        voiceEngine.keepLast = DEBUG;
        void voiceEngine.loadReciters().then(r => this.reciters = r).catch(() => undefined);
        // Fetch the model in the background once the page is shown, so the first listen starts at once.
        // Not on mobile data or with data saver: the model (28 MB) is then fetched only when the user presses Listen.
        if (!platform.isWeb || !meteredConnection()) setTimeout(() => void voiceEngine.load().catch(() => undefined), 300);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener(EVENTS.LANG_CHANGE, this.onLangChange);
        window.removeEventListener(EVENTS.APP_STATE_CHANGE, this.onAppState);
        this.stop();
    }

    private onLangChange = () => {
        this.t = i18n.t;
    };

    private onAppState = (e: Event) => {
        // the microphone is never left open in the background
        if (!(e as CustomEvent<AppStatePayload>).detail.isActive) this.stop();
    };

    private get busy() {
        return this.phase === 'loading' || this.phase === 'listening' || this.phase === 'thinking';
    }

    private listen = async () => {
        if (this.busy) return;
        const run = ++this.run;
        this.errorMsg = '';
        this.errorHint = '';
        this.match = null;
        this.progress = 0;
        this.phase = voiceEngine.ready ? 'listening' : 'loading';
        try {
            const result = await voiceEngine.listen(p => {
                if (run !== this.run) return;
                this.progress = p;
                this.phase = p >= 1 ? 'thinking' : 'listening';
            });
            if (run !== this.run) return;
            this.lastListen = voiceEngine.last;
            this.micCleaned = stillCleaned(audioManager.micInfo);
            if (result.match) {
                const m = result.match;
                this.match = m;
                this.found = addToHistory(this.found, m, 'found');
                this.phase = 'match';
                void platform.hapticSuccess();
            } else if (result.maybe) {
                // a guess: shown in amber, here and in the list below, never as found
                this.match = result.maybe;
                this.found = addToHistory(this.found, result.maybe, 'maybe');
                this.phase = 'maybe';
            } else {
                this.phase = result.tooLoud ? 'loud' : result.noVoice ? 'quiet' : result.unsure ? 'unsure' : 'nomatch';
            }
        } catch (err) {
            if (run !== this.run) return;
            if (err instanceof ListenCancelled) {
                this.phase = 'idle';
                return;
            }
            const t = this.t, name = (err as { name?: string })?.name;
            if (name === 'NotAllowedError' || name === 'SecurityError') [this.errorMsg, this.errorHint] = [t.micDenied, t.micDeniedHint];
            else if (err instanceof DownloadFailed) [this.errorMsg, this.errorHint] = [t.downloadFailed, t.downloadFailedHint];
            else if (err instanceof NoAudio || name === 'NotFoundError' || name === 'NotReadableError') [this.errorMsg, this.errorHint] = [t.noAudio, t.noAudioHint];
            else [this.errorMsg, this.errorHint] = [t.errorGeneric, ''];
            this.download = null;
            this.phase = 'error';
        }
    };

    /** Shares the name heard with a link to the app; a browser without a share menu copies the text. */
    private share = async () => {
        if (!this.match) return;
        const t = this.t, name = this.nameOf(this.match);
        const text = (this.phase === 'maybe' ? t.shareMaybe : t.shareFound).replace('{name}', name);
        if (await platform.share(text, SITE.origin + langPath(i18n.currentLang)) === 'copied') {
            this.copied = true;
            setTimeout(() => this.copied = false, 2000);
        }
    };

    private stop = () => {
        if (!this.busy) return;
        this.run++;
        voiceEngine.cancel();
        this.phase = 'idle';
    };

    private finishOnboarding = () => {
        localStorage.setItem(ONBOARDED_KEY, 'true');
        this.showOnboard = false;
    };

    private nameOf = (r: Reciter) => (arabicScript(i18n.currentLang) ? r.ar : r.en);

    private view(): { ring: RingMode; heading: string; detail: string; pill: StatusState; pillText: string; hint: string } {
        const t = this.t;
        switch (this.phase) {
            case 'loading':
                return this.download === null
                    ? {ring: 'busy', heading: t.loading, detail: '', pill: 'listening', pillText: t.loading, hint: t.holdNear}
                    : {
                        ring: 'busy', heading: t.loading, detail: `${Math.round(this.download * 100)} %`, pill: 'listening', pillText: t.loading,
                        hint: t.firstDownload.replace('{mb}', String(voiceEngine.downloadMb)),
                    };
            case 'listening': {
                const left = Math.max(1, Math.ceil((1 - this.progress) * DEFAULT_LISTEN.listenSeconds));
                return {ring: 'listening', heading: t.listening, detail: `${left} ${t.secondsLeft}`, pill: 'listening', pillText: t.listening, hint: t.holdNear};
            }
            case 'thinking':
                return {ring: 'busy', heading: t.thinking, detail: '', pill: 'listening', pillText: t.thinking, hint: ''};
            case 'match':
                return {ring: 'match', heading: this.match ? this.nameOf(this.match) : '', detail: '', pill: 'match', pillText: t.matchFound, hint: ''};
            case 'maybe':
                return {ring: 'maybe', heading: this.match ? this.nameOf(this.match) : '', detail: t.maybe, pill: 'quiet', pillText: t.maybe, hint: t.unsureHint};
            case 'unsure':
                return {ring: 'miss', heading: t.unsure, detail: '', pill: 'idle', pillText: t.unsure, hint: t.unsureHint};
            case 'nomatch':
                return {ring: 'miss', heading: t.notInList, detail: '', pill: 'idle', pillText: t.notInList, hint: t.notInListHint};
            case 'quiet':
                return {ring: 'miss', heading: t.noVoice, detail: '', pill: 'quiet', pillText: t.noVoice, hint: t.noVoiceHint};
            case 'loud':
                return {ring: 'miss', heading: t.tooLoud, detail: '', pill: 'quiet', pillText: t.tooLoud, hint: t.tooLoudHint};
            case 'error':
                return {ring: 'miss', heading: this.errorMsg, detail: '', pill: 'quiet', pillText: this.errorMsg, hint: this.errorHint};
            default:
                return {ring: 'idle', heading: t.ready, detail: '', pill: 'idle', pillText: t.ready, hint: t.holdNear};
        }
    }

    render() {
        const t = this.t;
        const v = this.view();
        const again = this.phase !== 'idle';

        return html`
            <onboarding-modal .dict=${t} ?hidden=${!this.showOnboard}
                              @onboard-complete=${this.finishOnboarding}></onboarding-modal>

            <div class="app-layout">
                <header class="app-header">
                    <div class="top-nav">
                        <select id="lang-select" class="lang-select" aria-label=${t.language}
                                @change=${(e: Event) => i18n.set((e.target as HTMLSelectElement).value as Lang)}>
                            ${LANGS.map(l => html`
                                <option value=${l} ?selected=${l === i18n.currentLang}>${LANG_NAMES[l]}</option>`)}
                        </select>
                    </div>

                    <div class="header-content">
                        <h1 class="logo-title">
                            <span>${t.appTitle}</span>${arabicScript(i18n.currentLang) ? NO_JOIN : ''}<span class="accent">${t.appAccent}</span>
                        </h1>
                        <p class="subtitle">${t.subtitle}</p>
                    </div>
                </header>

                <main class="stage">
                    <div class="orb-container">
                        <div class="halo-layer">
                            <halo-visualizer .active=${this.busy}></halo-visualizer>
                        </div>
                        <div class="ring-layer">
                            <listen-ring id="listen-ring" .mode=${v.ring} .progress=${this.progress}
                                         .heading=${v.heading} .detail=${v.detail}></listen-ring>
                        </div>
                    </div>

                    <div class="pill-container">
                        <status-pill id="status-pill" .state=${v.pill} .text=${v.pillText}></status-pill>
                    </div>
                    <div id="hint" class="hint">
                        ${v.hint}
                        ${this.match && (this.phase === 'match' || this.phase === 'maybe') ? html`
                            <div id="result-actions" class="result-actions">
                                ${this.match.page ? html`
                                    <a id="hear-more" class="chip" href=${pageUrl(this.match.page, i18n.currentLang)}
                                       target="_blank" rel="noopener">${t.hearMore}</a>` : ''}
                                <button id="share-btn" class="chip" @click=${this.share}>${this.copied ? t.copied : t.share}</button>
                            </div>` : ''}
                    </div>
                    ${this.micCleaned && !this.busy && this.phase !== 'match' ? html`<p id="mic-cleaned" class="hint">${t.micCleaned}</p>` : ''}
                </main>

                <footer class="app-footer">
                    ${this.busy ? html`
                        <button id="stop-btn" class="secondary-btn tall" @click=${this.stop}>${t.stopBtn}</button>
                    ` : html`
                        <button id="listen-btn" class="primary-btn" @click=${this.listen}>
                            ${again ? t.againBtn : t.listenBtn}
                        </button>
                    `}

                    <button id="reciters-btn" class="text-btn wide" ?hidden=${!this.reciters.length}
                            @click=${() => this.reciterList.open()}>
                        ${t.knownReciters} (${this.reciters.length})
                    </button>

                    <match-history id="match-history" ?hidden=${!this.found.length}
                                   .heading=${t.historyTitle} .maybeLabel=${t.maybeTag}
                                   .rows=${this.found.map(e => ({name: this.nameOf(e.reciter), certainty: e.certainty}))}></match-history>

                    <p class="version-line">
                        <span id="version">v${__APP_VERSION__} ·</span>
                        <a id="privacy-link" href=${PRIVACY_URL} target="_blank" rel="noopener">${t.privacy}</a> ·
                        <a id="source-link" href=${SOURCE_URL} target="_blank" rel="noopener">${t.source}</a>
                        ${showPlayLink() ? html`<span id="play-link-item"> ·
                            <a id="play-link" href=${PLAY_URL} target="_blank" rel="noopener">${t.getOnPlay}</a></span>` : ''}
                    </p>
                    ${DEBUG ? html`
                        <debug-panel id="debug-panel" .listen=${this.lastListen} .answer=${`${this.phase}: ${v.pillText}`}
                                     .threshold=${voiceEngine.threshold} .lead=${voiceEngine.lead}></debug-panel>` : ''}
                    <pwa-install-banner .dict=${t}></pwa-install-banner>
                </footer>
            </div>

            <reciter-list .heading=${t.knownReciters} .closeLabel=${t.close} .searchLabel=${t.searchReciter}
                          .noResult=${t.noReciterFound} .reciters=${this.reciters}
                          .arabicFirst=${arabicScript(i18n.currentLang)} .locale=${i18n.currentLang}></reciter-list>

            <div id="pwa-toast" class="pwa-toast" role="status">
                <span class="message">${t.newUpdate}</span>
                <div class="actions">
                    <button id="pwa-refresh" class="primary-btn">${t.refresh}</button>
                    <button id="pwa-close" class="secondary-btn">${t.dismiss}</button>
                </div>
            </div>
        `;
    }
}
