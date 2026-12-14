import { useSyncExternalStore } from 'react';

/** Per-course study preferences, saved in localStorage (per device). */
export interface CoursePrefs {
  /** Include Term-derived cards in Flashcards. Unset = use the course setting. */
  termCards?: boolean;
}

const KEY = 'quizing-base:prefs:v1';
const listeners = new Set<() => void>();
let cache: Record<string, CoursePrefs> = load();
const EMPTY: CoursePrefs = {};

function load(): Record<string, CoursePrefs> {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useCoursePrefs(courseId: string): CoursePrefs {
  const store = useSyncExternalStore(subscribe, () => cache, () => cache);
  return store[courseId] ?? EMPTY;
}

export function setCoursePref<K extends keyof CoursePrefs>(courseId: string, key: K, value: CoursePrefs[K]) {
  cache = { ...cache, [courseId]: { ...cache[courseId], [key]: value } };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* storage unavailable — keep in memory */
  }
  listeners.forEach((l) => l());
}
