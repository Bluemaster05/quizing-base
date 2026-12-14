import { useSyncExternalStore } from 'react';

/**
 * Study progress saved in localStorage (per device). Keyed by course id and
 * item id, so it survives data edits as long as ids don't change.
 */
export type CardStatus = 'known' | 'learning';

export interface ProblemRecord {
  /** Result of the most recent attempt. */
  lastCorrect: boolean;
  attempts: number;
  correct: number;
}

interface CourseProgress {
  cards: Record<string, CardStatus>;
  problems: Record<string, ProblemRecord>;
}

type Store = Record<string, CourseProgress>;

const KEY = 'quizing-base:progress:v1';
const listeners = new Set<() => void>();
let cache: Store = load();

function load(): Store {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
}

function save(next: Store) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or unavailable (private mode) — keep in memory */
  }
  listeners.forEach((l) => l());
}

function course(store: Store, courseId: string): CourseProgress {
  return store[courseId] ?? { cards: {}, problems: {} };
}

if (typeof window !== 'undefined') {
  // Keep multiple open tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      cache = load();
      listeners.forEach((l) => l());
    }
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Reactive progress for one course. */
export function useProgress(courseId: string): CourseProgress {
  const store = useSyncExternalStore(subscribe, () => cache, () => cache);
  return course(store, courseId);
}

export function setCardStatus(courseId: string, cardId: string, status: CardStatus | null) {
  const c = course(cache, courseId);
  const cards = { ...c.cards };
  if (status) cards[cardId] = status;
  else delete cards[cardId];
  save({ ...cache, [courseId]: { ...c, cards } });
}

export function recordProblem(courseId: string, problemId: string, correct: boolean) {
  const c = course(cache, courseId);
  const prev = c.problems[problemId] ?? { lastCorrect: false, attempts: 0, correct: 0 };
  const rec: ProblemRecord = { lastCorrect: correct, attempts: prev.attempts + 1, correct: prev.correct + (correct ? 1 : 0) };
  save({ ...cache, [courseId]: { ...c, problems: { ...c.problems, [problemId]: rec } } });
}

/** Clear progress for specific ids (or all of a kind when ids omitted). */
export function resetProgress(courseId: string, kind: 'cards' | 'problems', ids?: readonly string[]) {
  const c = course(cache, courseId);
  let next: CourseProgress[typeof kind] = {};
  if (ids) {
    next = { ...c[kind] } as typeof next;
    for (const id of ids) delete (next as Record<string, unknown>)[id];
  }
  save({ ...cache, [courseId]: { ...c, [kind]: next } });
}
