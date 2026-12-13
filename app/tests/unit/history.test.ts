import {describe, expect, it} from 'vitest';
import {addToHistory} from '../../src/core/history';

const a = {id: 'a'}, b = {id: 'b'};

describe('the list of reciters heard', () => {
    it('keeps how sure each answer was, newest first', () => {
        let h = addToHistory([], a, 'found');
        h = addToHistory(h, b, 'maybe');
        expect(h).toEqual([{reciter: b, certainty: 'maybe'}, {reciter: a, certainty: 'found'}]);
    });

    it('a sure answer turns an earlier guess into found', () => {
        const h = addToHistory(addToHistory([], a, 'maybe'), a, 'found');
        expect(h).toEqual([{reciter: a, certainty: 'found'}]);
    });

    it('a later guess never turns a found reciter back into a guess', () => {
        const h = addToHistory(addToHistory([], a, 'found'), a, 'maybe');
        expect(h).toEqual([{reciter: a, certainty: 'found'}]);
    });
});
