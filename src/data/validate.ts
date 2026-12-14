import type { ContentBlock, Course, PracticeProblem } from './schema';

export interface ValidationIssue {
  level: 'error' | 'warning';
  /** Where the problem is, e.g. "mock-course › ch02 › problems › ch02-p3". */
  path: string;
  message: string;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BLOCK_TYPES = new Set(['paragraph', 'heading', 'list', 'callout', 'code', 'table', 'image', 'example']);
const PROBLEM_TYPES = new Set(['multiple-choice', 'multi-select', 'true-false', 'short-answer', 'free-response']);

const blank = (s: unknown) => typeof s !== 'string' || s.trim() === '';

/** Check a list of courses for structural mistakes the type system can't catch. */
export function validateCourses(courses: readonly Course[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const courseIds = new Set<string>();
  for (const course of courses) {
    if (courseIds.has(course.id)) {
      issues.push({ level: 'error', path: course.id, message: `Duplicate course id "${course.id}".` });
    }
    courseIds.add(course.id);
    issues.push(...validateCourse(course));
  }
  return issues;
}

export function validateCourse(course: Course): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (path: string, message: string) => issues.push({ level: 'error', path, message });
  const warn = (path: string, message: string) => issues.push({ level: 'warning', path, message });

  const cPath = course.id || '(course without id)';
  if (blank(course.id)) err(cPath, 'Course is missing an id.');
  else if (!SLUG.test(course.id)) err(cPath, `Course id "${course.id}" must be a lowercase slug like "bio-101".`);
  if (blank(course.title)) err(cPath, 'Course is missing a title.');
  if (!Array.isArray(course.chapters) || course.chapters.length === 0) {
    err(cPath, 'Course has no chapters.');
    return issues;
  }

  const chapterIds = new Set<string>();
  const seen = { term: new Map<string, string>(), topic: new Map<string, string>(), problem: new Map<string, string>(), flashcard: new Map<string, string>() };
  const relatedRefs: { path: string; id: string }[] = [];

  const checkId = (kind: keyof typeof seen, id: string, path: string) => {
    if (blank(id)) return err(path, `A ${kind} is missing an id.`);
    const prev = seen[kind].get(id);
    if (prev) err(path, `Duplicate ${kind} id "${id}" (also in ${prev}). Ids must be unique across the course.`);
    else seen[kind].set(id, path);
  };

  for (const ch of course.chapters) {
    const chPath = `${cPath} › ${ch.id || '(chapter without id)'}`;
    if (blank(ch.id)) err(chPath, 'Chapter is missing an id.');
    else if (chapterIds.has(ch.id)) err(chPath, `Duplicate chapter id "${ch.id}".`);
    chapterIds.add(ch.id);
    if (blank(ch.title)) err(chPath, 'Chapter is missing a title.');

    const counts = [ch.terms, ch.topics, ch.problems, ch.flashcards].map((a) => a?.length ?? 0);
    if (counts.every((n) => n === 0)) warn(chPath, 'Chapter has no content yet.');

    for (const t of ch.terms ?? []) {
      const p = `${chPath} › terms › ${t.id}`;
      checkId('term', t.id, p);
      if (blank(t.term)) err(p, 'Term is missing `term`.');
      if (blank(t.definition)) err(p, 'Term is missing `definition`.');
    }

    for (const t of ch.topics ?? []) {
      const p = `${chPath} › topics › ${t.id}`;
      checkId('topic', t.id, p);
      if (blank(t.title)) err(p, 'Topic is missing `title`.');
      if (!Array.isArray(t.blocks) || t.blocks.length === 0) warn(p, 'Topic has no content blocks.');
      else t.blocks.forEach((b, i) => checkBlock(b, `${p} › blocks[${i}]`, err));
      for (const id of t.relatedTermIds ?? []) relatedRefs.push({ path: p, id });
    }

    for (const q of ch.problems ?? []) {
      const p = `${chPath} › problems › ${q.id}`;
      checkId('problem', q.id, p);
      checkProblem(q, p, err, warn);
    }

    for (const f of ch.flashcards ?? []) {
      const p = `${chPath} › flashcards › ${f.id}`;
      checkId('flashcard', f.id, p);
      if (blank(f.front)) err(p, 'Flashcard is missing `front`.');
      if (blank(f.back)) err(p, 'Flashcard is missing `back`.');
    }
  }

  for (const ref of relatedRefs) {
    if (!seen.term.has(ref.id)) err(ref.path, `relatedTermIds references unknown term "${ref.id}".`);
  }
  return issues;
}

function checkBlock(b: ContentBlock, path: string, err: (p: string, m: string) => void) {
  if (!b || !BLOCK_TYPES.has((b as { type: string }).type)) {
    err(path, `Unknown block type "${(b as { type?: string })?.type}".`);
    return;
  }
  switch (b.type) {
    case 'paragraph':
    case 'heading':
      if (blank(b.text)) err(path, `${b.type} block has empty text.`);
      break;
    case 'list':
      if (!b.items?.length) err(path, 'List block has no items.');
      break;
    case 'callout':
      if (blank(b.text)) err(path, 'Callout block has empty text.');
      break;
    case 'code':
      if (blank(b.code)) err(path, 'Code block is empty.');
      break;
    case 'table':
      if (!b.headers?.length) err(path, 'Table block has no headers.');
      b.rows?.forEach((r, i) => {
        if (r.length !== b.headers.length) err(path, `Table row ${i} has ${r.length} cells but there are ${b.headers.length} headers.`);
      });
      break;
    case 'image':
      if (blank(b.src)) err(path, 'Image block is missing `src`.');
      if (blank(b.alt)) err(path, 'Image block is missing `alt` text.');
      break;
    case 'example':
      if (blank(b.problem) || blank(b.solution)) err(path, 'Example block needs both `problem` and `solution`.');
      break;
  }
}

function checkProblem(
  q: PracticeProblem,
  path: string,
  err: (p: string, m: string) => void,
  warn: (p: string, m: string) => void,
) {
  if (!PROBLEM_TYPES.has(q.type)) {
    err(path, `Unknown problem type "${(q as { type: string }).type}".`);
    return;
  }
  if (blank(q.prompt)) err(path, 'Problem is missing `prompt`.');
  if (blank(q.explanation)) warn(path, 'Problem has no `explanation` (recommended).');
  q.context?.forEach((b, i) => checkBlock(b, `${path} › context[${i}]`, err));

  switch (q.type) {
    case 'multiple-choice':
      if (!q.choices || q.choices.length < 2) err(path, 'Multiple choice needs at least 2 choices.');
      else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) {
        err(path, `answer index ${q.answer} is out of range (0–${q.choices.length - 1}).`);
      }
      break;
    case 'multi-select':
      if (!q.choices || q.choices.length < 2) err(path, 'Multi-select needs at least 2 choices.');
      else if (!q.answers?.length) err(path, 'Multi-select needs at least one correct answer.');
      else if (q.answers.some((a) => !Number.isInteger(a) || a < 0 || a >= q.choices.length)) {
        err(path, `answers ${JSON.stringify(q.answers)} contain an index out of range (0–${q.choices.length - 1}).`);
      } else if (new Set(q.answers).size !== q.answers.length) err(path, 'answers contains duplicates.');
      break;
    case 'true-false':
      if (typeof q.answer !== 'boolean') err(path, 'True/false `answer` must be true or false.');
      break;
    case 'short-answer':
      if (!q.acceptedAnswers?.length || q.acceptedAnswers.every(blank)) err(path, 'Short answer needs at least one accepted answer.');
      break;
    case 'free-response':
      if (blank(q.modelAnswer)) err(path, 'Free response needs a `modelAnswer`.');
      break;
  }
}
