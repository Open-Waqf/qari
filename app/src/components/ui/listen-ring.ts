import {css, html, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';

export type RingMode = 'idle' | 'busy' | 'listening' | 'match' | 'maybe' | 'miss';

/** The big circle: fills while listening, then shows the answer. It never shows a score. */
@customElement('listen-ring')
export class ListenRing extends LitElement {
    @property({type: Number}) progress = 0;
    @property() mode: RingMode = 'idle';
    @property() heading = '';
    @property() detail = '';

    static styles = css`
        :host {
            display: block;
            position: relative;
            width: var(--ring-size, 240px);
            height: var(--ring-size, 240px);
        }

        svg {
            width: 100%;
            height: 100%;
            direction: ltr; /* the circle geometry is the same in right-to-left languages */
        }

        .track {
            fill: none;
            stroke: rgba(255, 255, 255, 0.1);
            stroke-width: 6;
        }

        .progress {
            fill: none;
            stroke: #00d2ff;
            stroke-width: 6;
            stroke-linecap: round;
            transform: rotate(-90deg);
            transform-origin: 50% 50%;
            transition: stroke-dashoffset 0.25s linear, stroke 0.3s ease;
            filter: drop-shadow(0 0 15px rgba(0, 210, 255, 0.3));
        }

        .match .progress {
            stroke: #10b981;
        }

        .miss .progress {
            stroke: rgba(255, 255, 255, 0.25);
            filter: none;
        }

        /* a guess, not a found reciter: amber and dashed, never the green of a match */
        .maybe .progress {
            stroke: #ffaa00;
            stroke-dasharray: 6 10;
            filter: none;
        }

        .busy .progress {
            transition: none;
            animation: spin 1.1s linear infinite;
        }

        @keyframes spin {
            from {
                transform: rotate(-90deg);
            }
            to {
                transform: rotate(270deg);
            }
        }

        .content {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 28px;
            box-sizing: border-box;
            text-align: center;
        }

        .heading {
            color: #fff;
            /* follows the ring size, so a long answer still fits inside a small ring */
            font-size: clamp(0.85rem, calc(var(--ring-size, 240px) / 12), 1.25rem);
            font-weight: 700;
            line-height: 1.25;
            overflow-wrap: anywhere;
            max-width: calc(var(--ring-size, 240px) * 0.75);
        }

        .match .heading {
            font-size: clamp(0.95rem, calc(var(--ring-size, 240px) / 10.5), 1.4rem);
        }

        .maybe .heading {
            color: #ffcc66;
        }

        .maybe .detail {
            color: #ffaa00;
        }

        .idle .heading, .busy .heading, .listening .heading {
            color: rgba(255, 255, 255, 0.75);
            font-size: 1rem;
            font-weight: 600;
        }

        .detail {
            margin-top: 8px;
            color: rgba(255, 255, 255, 0.6);
            font-size: 0.85rem;
            font-variant-numeric: tabular-nums;
        }

        .mic {
            width: 44px;
            height: 44px;
            color: rgba(255, 255, 255, 0.5);
            margin-bottom: 10px;
        }

        @media (prefers-reduced-motion: reduce) {
            .busy .progress {
                animation-duration: 3s;
            }
        }
    `;

    render() {
        const r = 100;
        const c = 2 * Math.PI * r;
        const shown = this.mode === 'busy' ? 0.25 : this.mode === 'match' || this.mode === 'maybe' || this.mode === 'miss' ? 1 : this.mode === 'idle' ? 0 : this.progress;
        return html`
            <div class=${this.mode}>
                <svg viewBox="0 0 240 240" aria-hidden="true">
                    <circle class="track" cx="120" cy="120" r=${r}></circle>
                    <circle class="progress" cx="120" cy="120" r=${r}
                            stroke-dasharray=${c} stroke-dashoffset=${c - shown * c}></circle>
                </svg>
                <div class="content" role="status" aria-live="polite">
                    ${this.mode === 'idle' ? html`
                        <svg class="mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                             stroke-linecap="round" aria-hidden="true">
                            <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"></path>
                        </svg>` : ''}
                    <div class="heading">${this.heading}</div>
                    ${this.detail ? html`<div class="detail">${this.detail}</div>` : ''}
                </div>
            </div>
        `;
    }
}
