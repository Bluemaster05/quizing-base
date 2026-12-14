import type { Course } from './schema';
import { validateCourses, type ValidationIssue } from './validate';

/**
 * Course discovery. Every `src/courses/<course-id>/index.ts` that
 * `export default`s a Course is picked up automatically — there is no
 * list to maintain. Add a folder, and the course appears.
 */
const modules = import.meta.glob<Course>('../courses/*/index.ts', { eager: true, import: 'default' });

export const courses: Course[] = Object.values(modules)
  .filter(Boolean)
  .sort((a, b) => a.title.localeCompare(b.title));

export function getCourse(id: string | undefined): Course | undefined {
  return courses.find((c) => c.id === id);
}

/** Data problems, surfaced as a banner in dev builds. */
export const dataIssues: ValidationIssue[] = import.meta.env.DEV ? validateCourses(courses) : [];
