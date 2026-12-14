import type { PracticeProblem } from '../data/schema';

/** What the student has entered for a problem, by problem type. */
export type Response =
  | { type: 'multiple-choice'; choice: number | null }
  | { type: 'multi-select'; choices: number[] }
  | { type: 'true-false'; value: boolean | null }
  | { type: 'short-answer'; text: string }
  | { type: 'free-response'; text: string; selfGrade: boolean | null };

export function emptyResponse(p: PracticeProblem): Response {
  switch (p.type) {
    case 'multiple-choice': return { type: p.type, choice: null };
    case 'multi-select': return { type: p.type, choices: [] };
    case 'true-false': return { type: p.type, value: null };
    case 'short-answer': return { type: p.type, text: '' };
    case 'free-response': return { type: p.type, text: '', selfGrade: null };
  }
}

/** Whether the response is complete enough to be checked. */
export function canCheck(r: Response): boolean {
  switch (r.type) {
    case 'multiple-choice': return r.choice !== null;
    case 'multi-select': return r.choices.length > 0;
    case 'true-false': return r.value !== null;
    case 'short-answer': return r.text.trim() !== '';
    case 'free-response': return true; // may reveal the model answer without typing
  }
}

export function normalizeAnswer(s: string, caseSensitive = false): string {
  const t = s.trim().replace(/\s+/g, ' ');
  return caseSensitive ? t : t.toLowerCase();
}

/**
 * Grade a response. Returns null for free-response problems that have not
 * been self-graded yet.
 */
export function grade(p: PracticeProblem, r: Response): boolean | null {
  if (p.type !== r.type) return false;
  switch (p.type) {
    case 'multiple-choice':
      return (r as Extract<Response, { type: 'multiple-choice' }>).choice === p.answer;
    case 'multi-select': {
      const chosen = new Set((r as Extract<Response, { type: 'multi-select' }>).choices);
      return chosen.size === p.answers.length && p.answers.every((a) => chosen.has(a));
    }
    case 'true-false':
      return (r as Extract<Response, { type: 'true-false' }>).value === p.answer;
    case 'short-answer': {
      const given = normalizeAnswer((r as Extract<Response, { type: 'short-answer' }>).text, p.caseSensitive);
      return p.acceptedAnswers.some((a) => normalizeAnswer(a, p.caseSensitive) === given);
    }
    case 'free-response':
      return (r as Extract<Response, { type: 'free-response' }>).selfGrade;
  }
}
