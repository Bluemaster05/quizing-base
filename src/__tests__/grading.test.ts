import { describe, expect, it } from 'vitest';
import { grade, normalizeAnswer } from '../lib/grading';
import type { PracticeProblem } from '../data/schema';

const mc: PracticeProblem = { id: 'a', type: 'multiple-choice', prompt: '', choices: ['x', 'y'], answer: 1 };
const ms: PracticeProblem = { id: 'b', type: 'multi-select', prompt: '', choices: ['x', 'y', 'z'], answers: [0, 2] };
const sa: PracticeProblem = { id: 'c', type: 'short-answer', prompt: '', acceptedAnswers: ['Mitochondria', 'mitochondrion'] };

describe('grade', () => {
  it('multiple choice', () => {
    expect(grade(mc, { type: 'multiple-choice', choice: 1 })).toBe(true);
    expect(grade(mc, { type: 'multiple-choice', choice: 0 })).toBe(false);
  });
  it('multi-select requires the exact set', () => {
    expect(grade(ms, { type: 'multi-select', choices: [2, 0] })).toBe(true);
    expect(grade(ms, { type: 'multi-select', choices: [0] })).toBe(false);
    expect(grade(ms, { type: 'multi-select', choices: [0, 1, 2] })).toBe(false);
  });
  it('short answer ignores case and extra whitespace', () => {
    expect(grade(sa, { type: 'short-answer', text: '  mitochondria ' })).toBe(true);
    expect(grade(sa, { type: 'short-answer', text: 'nucleus' })).toBe(false);
    expect(grade({ ...sa, caseSensitive: true }, { type: 'short-answer', text: 'mitochondria' })).toBe(false);
    expect(normalizeAnswer('A   B')).toBe('a b');
  });
});
