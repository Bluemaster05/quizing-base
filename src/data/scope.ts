import type { Chapter, Course, Flashcard, PracticeProblem, Term, Topic } from './schema';

/** An item from a unit, tagged with the chapter it came from. */
export interface Scoped<T> {
  item: T;
  chapter: Chapter;
}

/** A flashcard as studied — either authored, or derived from a Term. */
export interface StudyCard extends Flashcard {
  /** Where this card came from. */
  source: 'flashcard' | 'term';
}

export interface ScopedData {
  course: Course;
  /** The chapters in scope, in course order. */
  chapters: Chapter[];
  /** True when every chapter of the course is in scope. */
  isFullCourse: boolean;
  terms: Scoped<Term>[];
  topics: Scoped<Topic>[];
  problems: Scoped<PracticeProblem>[];
  flashcards: Scoped<StudyCard>[];
}

/** Prefix used for flashcards derived from terms, to keep ids distinct. */
export const TERM_CARD_PREFIX = 'term:';

export interface ScopeOptions {
  /** Include flashcards derived from Terms. Defaults to the course's `termsAsFlashcards` setting. */
  includeTermCards?: boolean;
}

/**
 * Resolve a chapter selection into the merged data for those chapters.
 *
 * @param chapterIds Chapters to include. `undefined`, `null` or an empty
 *                   array means the whole course. Unknown ids are ignored.
 */
export function selectScope(course: Course, chapterIds?: readonly string[] | null, options: ScopeOptions = {}): ScopedData {
  const wanted = new Set(chapterIds ?? []);
  let chapters = wanted.size ? course.chapters.filter((c) => wanted.has(c.id)) : course.chapters;
  if (chapters.length === 0) chapters = course.chapters; // all ids invalid → fall back to everything

  const termsAsCards = options.includeTermCards ?? course.settings?.termsAsFlashcards ?? true;
  const data: ScopedData = {
    course,
    chapters,
    isFullCourse: chapters.length === course.chapters.length,
    terms: [],
    topics: [],
    problems: [],
    flashcards: [],
  };

  for (const chapter of chapters) {
    for (const item of chapter.terms ?? []) data.terms.push({ item, chapter });
    for (const item of chapter.topics ?? []) data.topics.push({ item, chapter });
    for (const item of chapter.problems ?? []) data.problems.push({ item, chapter });
    for (const card of chapter.flashcards ?? []) {
      data.flashcards.push({ item: { ...card, source: 'flashcard' }, chapter });
    }
    if (termsAsCards) {
      for (const t of chapter.terms ?? []) {
        if (t.flashcard === false) continue;
        const back = t.example ? `${t.definition}\n\n*Example:* ${t.example}` : t.definition;
        data.flashcards.push({
          item: { id: TERM_CARD_PREFIX + t.id, front: t.term, back, tags: t.tags, source: 'term' },
          chapter,
        });
      }
    }
  }
  return data;
}

/** Parse the `?ch=a,b,c` URL param. Returns [] (= whole course) when absent/invalid. */
export function parseChapterParam(course: Course, param: string | null | undefined): string[] {
  if (!param) return [];
  const valid = new Set(course.chapters.map((c) => c.id));
  const ids = param.split(',').map((s) => s.trim()).filter((s) => valid.has(s));
  // Selecting every chapter is the same as the full course — normalise to [].
  return ids.length === course.chapters.length ? [] : [...new Set(ids)];
}

/** Serialise a chapter selection back to the `ch` param (null = whole course). */
export function formatChapterParam(course: Course, ids: readonly string[]): string | null {
  const set = new Set(ids);
  const ordered = course.chapters.filter((c) => set.has(c.id)).map((c) => c.id);
  if (ordered.length === 0 || ordered.length === course.chapters.length) return null;
  return ordered.join(',');
}

/** "Ch 3" or "Ch 3 · Title" style label for a chapter. */
export function chapterLabel(chapter: Chapter, withTitle = false): string {
  const num = chapter.number != null ? `Ch ${chapter.number}` : chapter.title;
  if (!withTitle || chapter.number == null) return num;
  return `${num} · ${chapter.title}`;
}

/** Human label for the current scope, e.g. "Whole course", "Ch 2 · Cells", "3 chapters". */
export function scopeLabel(data: Pick<ScopedData, 'chapters' | 'isFullCourse'>): string {
  if (data.isFullCourse) return 'Whole course';
  if (data.chapters.length === 1) return chapterLabel(data.chapters[0], true);
  return `${data.chapters.length} chapters`;
}
