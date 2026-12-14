/**
 * `npm run validate` — checks every course in src/courses for data mistakes
 * (duplicate ids, answer indexes out of range, broken term references…).
 * Exits with code 1 if any errors are found, so it can gate CI.
 */
import { readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Course } from '../src/data/schema.ts';
import { validateCourses } from '../src/data/validate.ts';

const coursesDir = resolve(import.meta.dirname, '../src/courses');
const courses: Course[] = [];

for (const dir of readdirSync(coursesDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const entry = join(coursesDir, dir.name, 'index.ts');
  if (!existsSync(entry)) {
    console.warn(`⚠  ${dir.name}: no index.ts, skipped`);
    continue;
  }
  const mod = (await import(pathToFileURL(entry).href)) as { default?: Course };
  if (!mod.default) {
    console.error(`✖  ${dir.name}/index.ts has no default export`);
    process.exitCode = 1;
    continue;
  }
  courses.push(mod.default);
}

const issues = validateCourses(courses);
const errors = issues.filter((i) => i.level === 'error');
const warnings = issues.filter((i) => i.level === 'warning');

for (const i of issues) console.log(`${i.level === 'error' ? '✖' : '⚠'}  ${i.path}\n   ${i.message}`);

for (const c of courses) {
  const n = (k: 'terms' | 'topics' | 'problems' | 'flashcards') => c.chapters.reduce((s, ch) => s + (ch[k]?.length ?? 0), 0);
  console.log(`•  ${c.id}: ${c.chapters.length} chapters, ${n('terms')} terms, ${n('topics')} topics, ${n('problems')} problems, ${n('flashcards')} flashcards`);
}
console.log(`\n${courses.length} course(s) checked: ${errors.length} error(s), ${warnings.length} warning(s).`);
if (errors.length) process.exitCode = 1;
