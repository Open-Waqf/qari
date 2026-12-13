/**
 * The reciters heard since the app was opened, newest first. Kept in memory only, never stored.
 * Each entry says how sure the answer was: "found" (a name) or "maybe" (a guess), so the list can show it.
 */
export type Certainty = 'found' | 'maybe';

export interface HistoryEntry<R extends { id: string }> {
    reciter: R;
    certainty: Certainty;
}

/** Puts the reciter on top. A guess never replaces an earlier sure answer for the same reciter. */
export function addToHistory<R extends { id: string }>(list: HistoryEntry<R>[], reciter: R, certainty: Certainty): HistoryEntry<R>[] {
    const before = list.find(e => e.reciter.id === reciter.id);
    const kept: Certainty = before?.certainty === 'found' ? 'found' : certainty;
    return [{reciter, certainty: kept}, ...list.filter(e => e.reciter.id !== reciter.id)];
}
