import {css, html, LitElement} from 'lit';
import {customElement, property, query, state} from 'lit/decorators.js';
import {platform} from '../../core/platform-service';
import {matchesSearch} from '../../core/search';

export interface ListedReciter {
    id: string;
    en: string;
    ar: string;
}

/** Dragged further than this share of the sheet's height, it closes when let go. */
const CLOSE_SHARE = 0.25;
/** A quick flick down (pixels per millisecond) closes it too, even if short. */
const CLOSE_SPEED = 0.6;

/**
 * A sheet from the bottom with every reciter the app can recognise, in Arabic and Latin letters.
 * The search finds a reciter by either name, whatever the app language. The small line at the top
 * shows it can be pulled down to close; the Close button, a tap outside and the Back button close it too.
 */
@customElement('reciter-list')
export class ReciterList extends LitElement {
    @property({type: Array}) reciters: ListedReciter[] = [];
    /** Arabic names come first in the Arabic app, Latin names in the others. */
    @property({type: Boolean}) arabicFirst = false;
    @property() locale = 'en';
    @property() heading = '';
    @property() closeLabel = '';
    @property() searchLabel = '';
    @property() noResult = '';

    @state() private query = '';

    @query('dialog') private dialog!: HTMLDialogElement;

    private drag: { y: number; t: number; id: number } | null = null;
    private dy = 0;

    static styles = css`
        dialog {
            background: #0b0f17;
            color: #f0f6fc;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-bottom: none;
            border-radius: 20px 20px 0 0;
            padding: 0;
            margin: auto auto 0;
            width: min(100vw, 520px);
            max-width: 100vw;
            /* a fixed height, so the sheet does not jump while the search narrows the list */
            height: min(85dvh, 720px);
            max-height: min(85dvh, 720px);
            box-sizing: border-box;
        }

        dialog[open] {
            animation: rise 0.22s ease-out;
        }

        @keyframes rise {
            from {
                transform: translateY(100%);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            dialog[open] {
                animation: none;
            }
        }

        dialog::backdrop {
            background: rgba(2, 4, 10, 0.8);
        }

        .box {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        /* the part that can be pulled: the grab line and the title bar */
        .pull {
            touch-action: none;
            cursor: grab;
            user-select: none;
        }

        .grip {
            display: flex;
            justify-content: center;
            padding: 10px 0 4px;
        }

        .grip span {
            width: 40px;
            height: 5px;
            border-radius: 3px;
            background: rgba(255, 255, 255, 0.3);
        }

        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 4px 20px 12px;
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

        button:focus-visible,
        input:focus-visible {
            outline: 2px solid #0077ff;
            outline-offset: 2px;
        }

        .search {
            padding: 0 20px 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        input {
            width: 100%;
            box-sizing: border-box;
            min-height: 44px;
            padding: 0 14px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            background: rgba(255, 255, 255, 0.05);
            color: inherit;
            font: inherit;
        }

        ol {
            margin: 0;
            padding: 8px 20px calc(20px + env(safe-area-inset-bottom, 0px));
            list-style: none;
            overflow-y: auto;
            overscroll-behavior: contain;
        }

        li {
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 10px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            text-align: start;
        }

        .main {
            font-size: 0.95rem;
        }

        .other {
            font-size: 0.8rem;
            color: #9ca3af;
        }

        .empty {
            padding: 16px 0;
            color: #9ca3af;
            text-align: center;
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

    private onClosed = () => {
        this.query = '';
        this.dialog.style.transform = '';
        this.dialog.style.transition = '';
    };

    private pullStart = (e: PointerEvent) => {
        if ((e.target as Element).closest('button')) return;
        this.drag = {y: e.clientY, t: e.timeStamp, id: e.pointerId};
        this.dy = 0;
        (e.currentTarget as Element).setPointerCapture(e.pointerId);
        this.dialog.style.transition = 'none';
    };

    private pullMove = (e: PointerEvent) => {
        if (!this.drag || e.pointerId !== this.drag.id) return;
        this.dy = Math.max(0, e.clientY - this.drag.y);
        this.dialog.style.transform = `translateY(${this.dy}px)`;
    };

    private pullEnd = (e: PointerEvent) => {
        if (!this.drag || e.pointerId !== this.drag.id) return;
        const speed = this.dy / Math.max(1, e.timeStamp - this.drag.t);
        this.drag = null;
        const close = this.dy > this.dialog.offsetHeight * CLOSE_SHARE || (this.dy > 20 && speed > CLOSE_SPEED);
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.dialog.style.transition = still ? 'none' : 'transform 0.2s ease-out';
        if (!close) {
            this.dialog.style.transform = '';
            return;
        }
        this.dialog.style.transform = 'translateY(100%)';
        setTimeout(() => this.dialog.close(), still ? 0 : 200);
    };

    render() {
        const sorted = [...this.reciters].sort((a, b) =>
            (this.arabicFirst ? a.ar : a.en).localeCompare(this.arabicFirst ? b.ar : b.en, this.locale));
        const shown = sorted.filter(r => matchesSearch(r, this.query));
        return html`
            <dialog aria-labelledby="title" @close=${this.onClosed}
                    @click=${(e: Event) => e.target === this.dialog && this.dialog.close()}>
                <div class="box">
                    <div class="pull" id="pull" @pointerdown=${this.pullStart} @pointermove=${this.pullMove}
                         @pointerup=${this.pullEnd} @pointercancel=${this.pullEnd}>
                        <div class="grip" aria-hidden="true"><span></span></div>
                        <header>
                            <h2 id="title">${this.heading} (${this.reciters.length})</h2>
                            <button @click=${() => this.dialog.close()}>${this.closeLabel}</button>
                        </header>
                    </div>
                    <div class="search">
                        <input id="search" type="search" .value=${this.query} placeholder=${this.searchLabel}
                               aria-label=${this.searchLabel} autocomplete="off" spellcheck="false"
                               @input=${(e: Event) => this.query = (e.target as HTMLInputElement).value}>
                    </div>
                    <ol>${shown.map(r => html`
                        <li>
                            <span class="main" lang=${this.arabicFirst ? 'ar' : 'en'}><bdi>${this.arabicFirst ? r.ar : r.en}</bdi></span>
                            <span class="other" lang=${this.arabicFirst ? 'en' : 'ar'}><bdi>${this.arabicFirst ? r.en : r.ar}</bdi></span>
                        </li>`)}
                    </ol>
                    ${shown.length ? '' : html`<p class="empty" id="no-result">${this.noResult}</p>`}
                </div>
            </dialog>
        `;
    }
}
