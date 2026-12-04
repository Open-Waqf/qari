import {css, html, LitElement} from 'lit';
import {customElement, property, query} from 'lit/decorators.js';
import {platform} from '../../core/platform-service';

/** A dialog with the names of the reciters the app can recognise. */
@customElement('reciter-list')
export class ReciterList extends LitElement {
    @property({type: Array}) names: string[] = [];
    @property() heading = '';
    @property() closeLabel = '';

    @query('dialog') private dialog!: HTMLDialogElement;

    static styles = css`
        dialog {
            background: #0b0f17;
            color: #f0f6fc;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 20px;
            padding: 0;
            width: min(92vw, 420px);
            max-height: min(80dvh, 640px);
        }

        dialog::backdrop {
            background: rgba(2, 4, 10, 0.8);
        }

        .box {
            display: flex;
            flex-direction: column;
            max-height: inherit;
        }

        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 16px 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        h2 {
            margin: 0;
            font-size: 1.05rem;
        }

        button {
            background: rgba(255, 255, 255, 0.08);
            color: inherit;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            min-height: 44px;
            padding: 0 16px;
            font: inherit;
            font-weight: 600;
            cursor: pointer;
        }

        button:focus-visible {
            outline: 2px solid #0077ff;
            outline-offset: 2px;
        }

        ol {
            margin: 0;
            padding: 8px 20px 20px;
            list-style: none;
            overflow-y: auto;
        }

        li {
            padding: 11px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            font-size: 0.95rem;
            text-align: start;
        }
    `;

    connectedCallback() {
        super.connectedCallback();
        // the Android back button closes the list instead of leaving the app
        platform.registerBackButton(() => {
            if (!this.dialog?.open) return false;
            this.dialog.close();
            return true;
        });
    }

    open() {
        if (!this.dialog.open) this.dialog.showModal();
    }

    render() {
        return html`
            <dialog aria-labelledby="title" @click=${(e: Event) => e.target === this.dialog && this.dialog.close()}>
                <div class="box">
                    <header>
                        <h2 id="title">${this.heading} (${this.names.length})</h2>
                        <button @click=${() => this.dialog.close()}>${this.closeLabel}</button>
                    </header>
                    <ol>${this.names.map(n => html`
                        <li>${n}</li>`)}
                    </ol>
                </div>
            </dialog>
        `;
    }
}
