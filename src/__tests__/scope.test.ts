import { describe, expect, it } from 'vitest';
import { defineCourse } from '../data/define';
import { formatChapterParam, parseChapterParam, scopeLabel, selectScope, TERM_CARD_PREFIX } from '../data/scope';

const course = defineCourse({
  id: 'test',
  title: 'Test',
  chapters: [
    { id: 'a', number: 1, title: 'A', terms: [{ id: 't1', term: 'T1', definition: 'D1' }], flashcards: [{ id: 'f1', front: 'F', back: 'B' }] },
    { id: 'b', number: 2, title: 'B', terms: [{ id: 't2', term: 'T2', definition: 'D2', flashcard: false }], problems: [{ id: 'p1', type: 'true-false', prompt: '?', answer: true }] },
    { id: 'c', title: 'Appendix', topics: [{ id: 'x', title: 'X', blocks: [] }] },
  ],
});

describe('selectScope', () => {
  it('returns the whole course when no chapters are given', () => {
    const d = selectScope(course);
    expect(d.isFullCourse).toBe(true);
    expect(d.chapters).toHaveLength(3);
    expect(d.terms.map((t) => t.item.id)).toEqual(['t1', 't2']);
    expect(d.problems).toHaveLength(1);
    expect(d.topics).toHaveLength(1);
  });

  it('merges only the selected chapters, in course order, tagged with their chapter', () => {
    const d = selectScope(course, ['c', 'a']);
    expect(d.chapters.map((c) => c.id)).toEqual(['a', 'c']);
    expect(d.isFullCourse).toBe(false);
    expect(d.terms).toHaveLength(1);
    expect(d.terms[0].chapter.id).toBe('a');
    expect(d.problems).toHaveLength(0);
  });

  it('derives flashcards from terms unless opted out', () => {
    const ids = selectScope(course).flashcards.map((f) => f.item.id);
    expect(ids).toEqual(['f1', `${TERM_CARD_PREFIX}t1`]);
    const off = selectScope({ ...course, settings: { termsAsFlashcards: false } });
    expect(off.flashcards.map((f) => f.item.id)).toEqual(['f1']);
  });

  it('falls back to the whole course for unknown ids', () => {
    expect(selectScope(course, ['nope']).isFullCourse).toBe(true);
  });
});

describe('chapter URL param', () => {
  it('parses, drops invalid ids, and normalises "all chapters" to []', () => {
    expect(parseChapterParam(course, null)).toEqual([]);
    expect(parseChapterParam(course, 'b,zzz')).toEqual(['b']);
    expect(parseChapterParam(course, 'a,b,c')).toEqual([]);
  });
  it('formats in course order and returns null for the whole course', () => {
    expect(formatChapterParam(course, ['c', 'a'])).toBe('a,c');
    expect(formatChapterParam(course, [])).toBeNull();
    expect(formatChapterParam(course, ['a', 'b', 'c'])).toBeNull();
  });
  it('labels scopes', () => {
    expect(scopeLabel(selectScope(course))).toBe('Whole course');
    expect(scopeLabel(selectScope(course, ['b']))).toBe('Ch 2 · B');
    expect(scopeLabel(selectScope(course, ['c']))).toBe('Appendix');
    expect(scopeLabel(selectScope(course, ['a', 'b']))).toBe('2 chapters');
  });
});

describe('includeTermCards option', () => {
  it('overrides the course setting both ways', () => {
    const ids = (on: boolean, c = course) => selectScope(c, null, { includeTermCards: on }).flashcards.map((f) => f.item.id);
    expect(ids(false)).toEqual(['f1']);
    expect(ids(true, { ...course, settings: { termsAsFlashcards: false } })).toEqual(['f1', `${TERM_CARD_PREFIX}t1`]);
  });
});
