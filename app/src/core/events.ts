export const EVENTS = {
    /** Fired when the app goes background/foreground */
    APP_STATE_CHANGE: 'app-state-change',
    /** Fired when the language changes */
    LANG_CHANGE: 'lang-change',
} as const;

export interface AppStatePayload {
    isActive: boolean;
}
