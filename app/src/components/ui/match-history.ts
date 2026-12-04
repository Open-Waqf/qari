import {css, html, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';

/** The reciters found since the app was opened. Kept in memory only, never stored. */
@customElement('match-history')
export class MatchHistory extends LitElement {
    @property({type: Array}) names: string[] = [];
    @property() heading = '';

    static styles = css`
        :host {
            display: block;
            margin-top: 24px;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            padding-top: 20px;
        }

        :host([hidden]) {
            display: none;
        }

        h2 {
            font-size: 0.8rem;
            color: var(--text-dim);
            margin: 0 0 12px;
            font-weight: 700;
        }

        ul {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        li {
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            padding: 12px 16px;
            margin-bottom: 8px;
            border-inline-start: 2px solid var(--secondary);
            text-align: start;
            font-weight: 600;
            font-size: 0.9rem;
            color: #fff;
        }
    `;

    render() {
        return html`
            <h2>${this.heading}</h2>
            <ul>${this.names.slice(0, 5).map(n => html`
                <li>${n}</li>`)}
            </ul>
        `;
    }
}
