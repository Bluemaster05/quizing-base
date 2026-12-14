import { describe, expect, it } from 'vitest';
import { validateCourse } from '../data/validate';
import type { Course } from '../data/schema';
import mock from '../courses/mock-course';

const errors = (c: Course) => validateCourse(c).filter((i) => i.level === 'error').map((i) => i.message);

describe('validateCourse', () => {
  it('accepts the mock course with no errors', () => {
    expect(errors(mock)).toEqual([]);
  });

  it('catches common data mistakes', () => {
    const bad: Course = {
      id: 'Bad Id',
      title: 'Bad',
      chapters: [
        {
          id: 'c1',
          title: 'C1',
          terms: [{ id: 'dup', term: 'X', definition: 'Y' }, { id: 'dup', term: 'X2', definition: 'Y2' }],
          topics: [{ id: 't', title: 'T', relatedTermIds: ['missing'], blocks: [{ type: 'table', headers: ['a', 'b'], rows: [['1']] }] }],
          problems: [
            { id: 'p1', type: 'multiple-choice', prompt: 'Q', choices: ['a', 'b'], answer: 2 },
            { id: 'p2', type: 'multi-select', prompt: 'Q', choices: ['a', 'b'], answers: [] },
            { id: 'p3', type: 'short-answer', prompt: 'Q', acceptedAnswers: [] },
          ],
        },
        { id: 'c1', title: 'Dup chapter', flashcards: [{ id: 'f', front: 'a', back: 'b' }] },
      ],
    };
    const msgs = errors(bad).join('\n');
    expect(msgs).toMatch(/lowercase slug/);
    expect(msgs).toMatch(/Duplicate term id "dup"/);
    expect(msgs).toMatch(/Duplicate chapter id "c1"/);
    expect(msgs).toMatch(/unknown term "missing"/);
    expect(msgs).toMatch(/Table row 0 has 1 cells/);
    expect(msgs).toMatch(/answer index 2 is out of range/);
    expect(msgs).toMatch(/at least one correct answer/);
    expect(msgs).toMatch(/at least one accepted answer/);
  });
});
