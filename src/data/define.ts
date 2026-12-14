import type { Chapter, Course } from './schema';

/**
 * Identity helpers that give full type-checking and editor autocomplete
 * when writing course data:
 *
 *   export default defineCourse({ id: 'bio-101', title: '…', chapters: [ch01] });
 *   export default defineChapter({ id: 'ch01', title: '…', terms: [ … ] });
 */
export function defineCourse(course: Course): Course {
  return course;
}

export function defineChapter(chapter: Chapter): Chapter {
  return chapter;
}
