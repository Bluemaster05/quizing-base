import { createContext, useContext, useMemo, useCallback, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Course } from '../data/schema';
import { useCoursePrefs } from '../lib/prefs';
import { formatChapterParam, parseChapterParam, selectScope, type ScopedData } from '../data/scope';

export interface ScopeValue {
  course: Course;
  data: ScopedData;
  /** Selected chapter ids; [] means the whole course. */
  selectedIds: string[];
  setChapters: (ids: readonly string[]) => void;
  /** "?ch=…" (or "") to append to links so they keep the current scope. */
  search: string;
  /** Whether Term-derived cards are included in flashcards (user toggle). */
  includeTermCards: boolean;
}

const Ctx = createContext<ScopeValue | null>(null);

export function ScopeProvider({ course, children }: { course: Course; children: ReactNode }) {
  const [params, setParams] = useSearchParams();
  const chParam = params.get('ch');
  const selectedIds = useMemo(() => parseChapterParam(course, chParam), [course, chParam]);
  const prefs = useCoursePrefs(course.id);
  const includeTermCards = prefs.termCards ?? course.settings?.termsAsFlashcards ?? true;
  const data = useMemo(() => selectScope(course, selectedIds, { includeTermCards }), [course, selectedIds, includeTermCards]);

  const setChapters = useCallback(
    (ids: readonly string[]) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const v = formatChapterParam(course, ids);
          if (v) next.set('ch', v);
          else next.delete('ch');
          next.delete('focus');
          return next;
        },
        { replace: true },
      );
    },
    [course, setParams],
  );

  const ch = formatChapterParam(course, selectedIds);
  const value = useMemo<ScopeValue>(
    () => ({ course, data, selectedIds, setChapters, search: ch ? `?ch=${ch}` : '', includeTermCards }),
    [course, data, selectedIds, setChapters, ch, includeTermCards],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useScope(): ScopeValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useScope must be used inside <ScopeProvider>');
  return v;
}

/** A stable key for the current scope; use to reset per-scope state. */
export function scopeKey(v: ScopeValue): string {
  return `${v.course.id}|${v.data.chapters.map((c) => c.id).join(',')}|${v.includeTermCards ? 't' : ''}`;
}
