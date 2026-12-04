import {css, html, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import {type Dict, i18n} from '../../core/i18n';

/** First-run screen: what the app does and that the sound stays on the device. */
@customElement('onboarding-modal')
export class OnboardingModal extends LitElement {
    @property({type: Object}) dict: Dict = i18n.t;

    static styles = css`
        :host {
            position: fixed;
            inset: 0;
            background: rgba(2, 4, 10, 0.95);
            z-index: 999;
            display: flex;
            justify-content: center;
            align-items: center;
            backdrop-filter: blur(10px);
            padding: 24px;
            padding-bottom: max(24px, env(safe-area-inset-bottom));
            box-sizing: border-box;
            overflow-y: auto;
        }

        :host([hidden]) {
            display: none;
        }

        .card {
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01));
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            padding: 32px;
            width: 100%;
            max-width: 340px;
            text-align: center;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        h2 {
            margin: 0 0 12px;
            font-size: 1.4rem;
        }

        h3 {
            margin: 0 0 6px;
            font-size: 1rem;
        }

        p {
            color: var(--text-dim, #9ca3af);
            line-height: 1.5;
            margin: 0 0 24px;
            font-size: 0.95rem;
        }

        button {
            background: #0077ff;
            color: white;
            border: none;
            padding: 16px;
            width: 100%;
            border-radius: 14px;
            font-weight: 600;
            font-size: 1rem;
            font-family: inherit;
            cursor: pointer;
        }

        button:focus-visible {
            outline: 2px solid #fff;
            outline-offset: 3px;
        }
    `;

    updated() {
        if (!this.hidden) this.shadowRoot?.querySelector('button')?.focus();
    }

    render() {
        return html`
            <div class="card" role="dialog" aria-modal="true" aria-labelledby="title">
                <h2 id="title">${this.dict.welcomeTitle}</h2>
                <p>${this.dict.welcomeDesc}</p>
                <h3>${this.dict.privacyTitle}</h3>
                <p>${this.dict.privacyDesc}</p>
                <button @click=${() => this.dispatchEvent(new CustomEvent('onboard-complete'))}>
                    ${this.dict.getStarted}
                </button>
            </div>
        `;
    }
}
