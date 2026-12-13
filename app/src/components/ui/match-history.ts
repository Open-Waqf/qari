import {css, html, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';
import type {Certainty} from '../../core/history';

export interface HistoryRow {
    name: string;
    certainty: Certainty;
}

/**
 * The reciters heard since the app was opened. Kept in memory only, never stored.
 * The colour says how sure the answer was, the same as the ring: green for found, amber and dashed for a guess.
 */
@customElement('match-history')
export class MatchHistory extends LitElement {
    @property({type: Array}) rows: HistoryRow[] = [];
    @property() heading = '';
    @property() maybeLabel = '';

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
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            padding: 12px 16px;
            margin-bottom: 8px;
            text-align: start;
            font-weight: 600;
            font-size: 0.9rem;
            color: #fff;
        }

        li.found {
            border-inline-start: 3px solid #10b981;
        }

        li.maybe {
            border-inline-start: 3px dashed #ffaa00;
            color: #ffcc66;
        }

        .tag {
            flex: none;
            font-size: 0.75rem;
            font-weight: 600;
            color: #ffaa00;
        }
    `;

    render() {
        return html`
            <h2>${this.heading}</h2>
            <ul>${this.rows.slice(0, 5).map(r => html`
                <li class=${r.certainty}>
                    <span>${r.name}</span>
                    ${r.certainty === 'maybe' ? html`<span class="tag">${this.maybeLabel}</span>` : ''}
                </li>`)}
            </ul>
        `;
    }
}
