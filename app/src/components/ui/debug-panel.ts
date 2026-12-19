import {css, html, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import {SAMPLE_RATE} from '../../voice/fbank';
import {DEFAULT_LISTEN, type ListenResult} from '../../voice/listen-session';
import {encodeWav} from '../../core/wav';
import type {MicInfo} from '../../core/raw-mic';

export interface DebugListen {
    audio: Float32Array;
    micRate: number;
    result: ListenResult;
    mic: MicInfo | null;
}

const on = (b: boolean) => (b ? 'ON' : 'off');

/**
 * Debug mode (open the page with ?debug=1): the numbers behind the last answer, and a button that saves the
 * exact sound the voice model was given. English only: it is a tool for whoever looks for a problem.
 * The file is saved on this device when the button is pressed. Nothing is sent anywhere.
 */
@customElement('debug-panel')
export class DebugPanel extends LitElement {
    @property({attribute: false}) listen: DebugListen | null = null;
    @property() answer = '';
    @property() threshold = 0;
    @property() lead = 0;

    static styles = css`
        :host {
            display: block;
            margin: 12px 0 0;
            padding: 10px 12px;
            border: 1px dashed rgba(255, 170, 0, 0.6);
            border-radius: 10px;
            font: 12px/1.5 ui-monospace, monospace;
            color: rgba(255, 255, 255, 0.85);
            text-align: left;
            direction: ltr;
            user-select: text;
        }

        b {
            color: #ffaa00;
        }

        button {
            margin-top: 8px;
            padding: 8px 12px;
            border-radius: 8px;
            border: 1px solid #ffaa00;
            background: transparent;
            color: #ffaa00;
            font: inherit;
            cursor: pointer;
        }
    `;

    /** The numbers as plain text (also what the tests read). */
    get report(): string {
        const l = this.listen;
        if (!l) return 'debug mode: listen once to see the numbers';
        const r = l.result, top = r.ranked[0]?.score ?? 0, second = r.ranked[1]?.score ?? 0;
        const limit = Math.max(this.threshold, r.ranked[0]?.reciter.limit ?? 0); // the best reciter's own limit, if he has one
        return [
            `answer: ${this.answer}`,
            ...r.ranked.map((c, i) => `${i + 1}. ${c.reciter.id} ${c.score.toFixed(3)}`),
            `lead: ${(top - second).toFixed(3)} (name needs score ${limit} and lead ${this.lead})`,
            `loudness (rms): ${r.rms.toFixed(5)} (quiet under ${DEFAULT_LISTEN.quietRms})`,
            `steadiness (loud/soft, voice band): ${r.steadiness.toFixed(2)} (steady noise under ${DEFAULT_LISTEN.steadyRatio})`,
            `too loud (samples at full scale): ${(r.clipped * 100).toFixed(2)} % (hint from ${DEFAULT_LISTEN.loudHint * 100} %, no name from ${DEFAULT_LISTEN.loudNoName * 100} %)`,
            `microphone: ${l.micRate} Hz, heard ${(l.audio.length / SAMPLE_RATE).toFixed(1)} s`,
            `browser cleaning: ${l.mic ? `echo ${on(l.mic.echoCancellation)}, noise ${on(l.mic.noiseSuppression)}, gain ${on(l.mic.autoGainControl)}${l.mic.askedAgain ? ' (the browser ignored the first request: asked again)' : ''}` : 'unknown'}`,
            `version: ${__APP_VERSION__}, ${navigator.userAgent}`,
        ].join('\n');
    }

    private save = () => {
        if (!this.listen) return;
        const url = URL.createObjectURL(encodeWav(this.listen.audio, SAMPLE_RATE));
        const a = document.createElement('a');
        a.href = url;
        a.download = `qari-heard-${new Date().toISOString().replace(/[:.]/g, '-')}.wav`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
    };

    render() {
        return html`
            <b>debug</b>
            <pre id="report" style="margin:4px 0 0;white-space:pre-wrap;word-break:break-word">${this.report}</pre>
            ${this.listen ? html`<button id="save-heard" @click=${this.save}>Save what I heard (WAV)</button>` : ''}
        `;
    }
}
