/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Quizing Base — Course Data Standard (v1)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every page in the app is generated from objects that follow these types.
 *  To add content you only add data — no UI code changes.
 *
 *  Hierarchy:   Course → Chapter[] → { terms, topics, problems, flashcards }
 *
 *  ID rules (enforced by `npm run validate`):
 *    • Course ids are URL slugs: lowercase letters, digits, dashes ("bio-101").
 *    • Chapter ids are unique within a course.
 *    • Term / topic / problem / flashcard ids are unique within a course
 *      (per kind), across ALL chapters. Prefixing with the chapter is a good
 *      habit: "ch02-mitosis".
 *    • Ids are used to save study progress, so don't rename them casually.
 *
 *  See DATA_FORMAT.md at the repo root for a full guide with examples.
 */

/**
 * A string with lightweight inline Markdown:
 *   **bold**   *italic* or _italic_   `inline code`   [link text](https://…)
 * A single newline renders as a line break. Use separate ContentBlocks for
 * separate paragraphs.
 */
export type RichText = string;

export type Difficulty = 'easy' | 'medium' | 'hard';

// ─── Course & Chapter ───────────────────────────────────────────────────────

export interface Course {
  /** URL slug, e.g. "bio-101". Must be unique across all courses. */
  id: string;
  /** Display name, e.g. "Intro to Biology". */
  title: string;
  /** Optional short catalog code, e.g. "BIO 101". */
  code?: string;
  /** Optional semester / term label, e.g. "Fall 2026". */
  term?: string;
  /** One or two sentences shown on the course card and overview. */
  description?: RichText;
  /** Optional accent color (any CSS color) used for the course card. */
  color?: string;
  settings?: CourseSettings;
  /** Chapters in the order they should appear. */
  chapters: Chapter[];
}

export interface CourseSettings {
  /**
   * When true (default), every Term is also studied as a flashcard
   * (front = term, back = definition). Individual terms can opt out with
   * `flashcard: false`.
   */
  termsAsFlashcards?: boolean;
}

export interface Chapter {
  /** Unique within the course, e.g. "ch01". */
  id: string;
  /** Chapter number shown in the UI ("Ch 3"). Optional. */
  number?: number;
  title: string;
  /** Short description shown on the overview. */
  summary?: RichText;
  /** All four units are optional; omit or leave empty if not needed. */
  terms?: Term[];
  topics?: Topic[];
  problems?: PracticeProblem[];
  flashcards?: Flashcard[];
}

// ─── Units ──────────────────────────────────────────────────────────────────

export interface Term {
  id: string;
  /** The word or phrase being defined. */
  term: string;
  definition: RichText;
  /** Optional usage example or extra context. */
  example?: RichText;
  /** Other names / abbreviations; also matched by search. */
  aliases?: string[];
  tags?: string[];
  /** Set false to exclude this term from the auto-generated flashcards. */
  flashcard?: boolean;
}

export interface Topic {
  id: string;
  title: string;
  /** One-line teaser shown when the topic is collapsed. */
  summary?: RichText;
  /** The explanation, built from content blocks (rendered in order). */
  blocks: ContentBlock[];
  /** Ids of Terms (anywhere in the course) to link from this topic. */
  relatedTermIds?: string[];
  tags?: string[];
}

export interface Flashcard {
  id: string;
  front: RichText;
  back: RichText;
  tags?: string[];
}

// ─── Content blocks (used by Topics and problem context) ────────────────────

export type ContentBlock =
  | ParagraphBlock
  | HeadingBlock
  | ListBlock
  | CalloutBlock
  | CodeBlock
  | TableBlock
  | ImageBlock
  | ExampleBlock;

export interface ParagraphBlock {
  type: 'paragraph';
  text: RichText;
}

export interface HeadingBlock {
  type: 'heading';
  text: string;
}

export interface ListBlock {
  type: 'list';
  items: RichText[];
  /** Numbered list when true. */
  ordered?: boolean;
}

export interface CalloutBlock {
  type: 'callout';
  variant: 'note' | 'tip' | 'warning' | 'important';
  title?: string;
  text: RichText;
}

export interface CodeBlock {
  type: 'code';
  code: string;
  language?: string;
  caption?: string;
}

export interface TableBlock {
  type: 'table';
  headers: RichText[];
  rows: RichText[][];
  caption?: string;
}

export interface ImageBlock {
  type: 'image';
  /** URL or path under /public (e.g. "images/cell.png"). */
  src: string;
  /** Required for accessibility. */
  alt: string;
  caption?: RichText;
}

/** A worked example; the solution is hidden until the student reveals it. */
export interface ExampleBlock {
  type: 'example';
  title?: string;
  problem: RichText;
  solution: RichText;
}

// ─── Practice problems ──────────────────────────────────────────────────────

interface ProblemBase {
  id: string;
  /** The question itself. */
  prompt: RichText;
  /** Optional extra material shown under the prompt (code, table, image…). */
  context?: ContentBlock[];
  /** Shown after the student answers. Strongly recommended. */
  explanation?: RichText;
  /** Optional hint the student can reveal before answering. */
  hint?: RichText;
  difficulty?: Difficulty;
  tags?: string[];
}

/** Pick exactly one choice. `answer` is the 0-based index of the correct choice. */
export interface MultipleChoiceProblem extends ProblemBase {
  type: 'multiple-choice';
  choices: RichText[];
  answer: number;
}

/** Pick every correct choice. `answers` are 0-based indexes. */
export interface MultiSelectProblem extends ProblemBase {
  type: 'multi-select';
  choices: RichText[];
  answers: number[];
}

export interface TrueFalseProblem extends ProblemBase {
  type: 'true-false';
  answer: boolean;
}

/**
 * Typed answer, auto-graded against `acceptedAnswers`.
 * Comparison ignores surrounding whitespace, repeated spaces and (unless
 * `caseSensitive`) letter case.
 */
export interface ShortAnswerProblem extends ProblemBase {
  type: 'short-answer';
  acceptedAnswers: string[];
  caseSensitive?: boolean;
}

/** Open-ended; the student compares with `modelAnswer` and self-grades. */
export interface FreeResponseProblem extends ProblemBase {
  type: 'free-response';
  modelAnswer: RichText;
  /** Optional checklist of points a good answer should cover. */
  rubric?: RichText[];
}

export type PracticeProblem =
  | MultipleChoiceProblem
  | MultiSelectProblem
  | TrueFalseProblem
  | ShortAnswerProblem
  | FreeResponseProblem;

export type ProblemType = PracticeProblem['type'];

export const PROBLEM_TYPE_LABELS: Record<ProblemType, string> = {
  'multiple-choice': 'Multiple choice',
  'multi-select': 'Select all',
  'true-false': 'True / False',
  'short-answer': 'Short answer',
  'free-response': 'Free response',
};
