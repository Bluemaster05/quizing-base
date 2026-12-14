# Course Data Format (v1)

This is the spec for writing course content for Quizing Base. **Every page in the app is generated from this data.** To add a course or change content, you only edit files in `src/courses/` and never touch UI code.

The source of truth for the types is [`src/data/schema.ts`](src/data/schema.ts). This document explains them with examples.

---

## 1. Where files go

```
src/courses/
  <course-id>/          ← one folder per course; the folder name should equal the course id
    index.ts            ← the course (required, must `export default defineCourse(...)`)
    ch01.ts             ← one file per chapter (recommended, not required)
    ch02.ts
    ...
public/
  <course-id>/          ← optional images for the course
```

Courses are **discovered automatically**. Any `src/courses/*/index.ts` with a default export shows up in the app, so there's no registry to update. Courses are listed alphabetically by title.

## 2. Hierarchy

```
Course
└─ Chapter[]                 (in display order)
   ├─ terms:      Term[]
   ├─ topics:     Topic[]       → explanation made of ContentBlock[]
   ├─ problems:   PracticeProblem[]
   └─ flashcards: Flashcard[]
```

All four units are **optional** in every chapter. Leave out the ones you don't need.

**Terms also become flashcards automatically**, with front = term and back = definition (plus the example, if given). Use `flashcards` only for cards that aren't glossary terms. To exclude one term from the cards, set `flashcard: false`. To turn this off for a whole course, set `settings: { termsAsFlashcards: false }`.

## 3. IDs (important)

| What | Rule | Example |
|---|---|---|
| Course `id` | Lowercase slug (`a-z`, `0-9`, `-`). It's used in the URL. Unique across courses. | `bio-101` |
| Chapter `id` | Unique within the course. Use only `a-z0-9-` because it appears in `?ch=` URLs. | `ch01`, `appendix` |
| Term / topic / problem / flashcard `id` | Unique **within the course for that kind**, across all chapters | `ch03-osmosis`, `ch03-p7` |

- Prefix item ids with the chapter id (`ch03-…`). This keeps them unique across chapters.
- Study progress (known cards, answered problems) is saved **by id**. Renaming an id resets its progress, while changing the text doesn't.

## 4. Text formatting (`RichText`)

Most text fields accept a small inline Markdown subset:

| Write | Get |
|---|---|
| `**bold**` | **bold** |
| `*italic*` or `_italic_` | *italic* |
| `` `code` `` | `code` |
| `[text](https://…)` | link (only `http(s):`, `mailto:`, `/`, `#` and `./` URLs) |
| a single `\n` | line break |

There are no headings, lists or tables inside a string. Use **content blocks** for those (section 7). Plain Unicode works everywhere (`Σ π ∫ ≤ → ²`). LaTeX math is **not** rendered.

## 5. Course & Chapter

```ts
// src/courses/bio-101/index.ts
import { defineCourse } from '../../data/define';
import ch01 from './ch01';
import ch02 from './ch02';

export default defineCourse({
  id: 'bio-101',                 // required, slug
  title: 'Intro to Biology',     // required
  code: 'BIO 101',               // optional, shown as a badge
  term: 'Fall 2026',             // optional
  description: 'Cells, genetics and evolution.', // optional, RichText
  color: '#0ea5e9',              // optional accent for the course card
  settings: { termsAsFlashcards: true },          // optional (default true)
  chapters: [ch01, ch02],        // required, display order
});
```

```ts
// src/courses/bio-101/ch01.ts
import { defineChapter } from '../../data/define';

export default defineChapter({
  id: 'ch01',                    // required
  number: 1,                     // optional; shown as "Ch 1". Omit for e.g. an appendix
  title: 'The Cell',             // required
  summary: 'Structure and function of cells.', // optional, RichText
  terms: [ /* Term[] */ ],
  topics: [ /* Topic[] */ ],
  problems: [ /* PracticeProblem[] */ ],
  flashcards: [ /* Flashcard[] */ ],
});
```

## 6. Units

### Term
```ts
{
  id: 'ch01-mitochondria',
  term: 'Mitochondria',                       // required
  definition: 'Organelles that produce **ATP** through cellular respiration.', // required
  example: 'Muscle cells have many mitochondria.', // optional
  aliases: ['mitochondrion'],                 // optional; matched by search
  tags: ['organelle'],                        // optional
  flashcard: false,                           // optional; exclude from auto flashcards
}
```

### Topic (explanation)
```ts
{
  id: 'ch01-membrane',
  title: 'The cell membrane',                 // required
  summary: 'A selectively permeable barrier.',// optional; shown while collapsed
  relatedTermIds: ['ch01-phospholipid'],      // optional; any term id in the course
  blocks: [                                   // required; see section 7
    { type: 'paragraph', text: 'The membrane is a **phospholipid bilayer**…' },
    { type: 'callout', variant: 'tip', text: 'Remember: hydrophilic heads face out.' },
  ],
}
```

### Flashcard
```ts
{ id: 'ch01-f1', front: 'Powerhouse of the cell?', back: 'Mitochondria' }
```

### Practice problems

Every problem has these fields:

| Field | Required | Notes |
|---|---|---|
| `id` | ✔ | |
| `type` | ✔ | One of the five types below |
| `prompt` | ✔ | RichText |
| `explanation` | recommended | Shown after answering, right or wrong |
| `hint` | | The student can reveal it before answering |
| `difficulty` | | `'easy'`, `'medium'` or `'hard'`; students can filter on it |
| `context` | | `ContentBlock[]` shown under the prompt (code, table, image…) |
| `tags` | | |

The five types and their extra fields:

```ts
// 1. Multiple choice: one correct answer. `answer` is the 0-based index.
{ id: 'p1', type: 'multiple-choice', prompt: '…', choices: ['A', 'B', 'C', 'D'], answer: 2, explanation: '…' }

// 2. Multi-select ("select all that apply"). `answers` are 0-based indexes.
{ id: 'p2', type: 'multi-select', prompt: '…', choices: ['A', 'B', 'C', 'D'], answers: [0, 3], explanation: '…' }

// 3. True / false
{ id: 'p3', type: 'true-false', prompt: '…', answer: false, explanation: '…' }

// 4. Short answer: typed and auto-graded.
//    Case-insensitive and whitespace-tolerant unless caseSensitive: true.
//    List every acceptable spelling or variant.
{ id: 'p4', type: 'short-answer', prompt: '…', acceptedAnswers: ['ATP', 'adenosine triphosphate'], explanation: '…' }

// 5. Free response: the student compares with the model answer and grades themselves.
{ id: 'p5', type: 'free-response', prompt: '…', modelAnswer: '…', rubric: ['Mentions X', 'Explains Y'], explanation: '…' }
```

⚠ `answer` / `answers` are **0-based**: the first choice is `0`. Choices are shown in the order written and labeled A, B, C…

## 7. Content blocks

Topics are built from `blocks`, and problems can use them in `context`. The available blocks:

```ts
{ type: 'paragraph', text: 'RichText…' }
{ type: 'heading', text: 'Plain text subheading' }
{ type: 'list', items: ['RichText', 'RichText'], ordered: false }
{ type: 'callout', variant: 'note' | 'tip' | 'warning' | 'important', title: 'optional', text: 'RichText' }
{ type: 'code', code: 'multi\nline', language: 'python', caption: 'optional' }
{ type: 'table', headers: ['Col A', 'Col B'], rows: [['a1', 'b1'], ['a2', 'b2']], caption: 'optional' }
{ type: 'image', src: 'bio-101/cell.png', alt: 'Required description', caption: 'optional RichText' }
{ type: 'example', title: 'optional', problem: 'RichText', solution: 'RichText (hidden until revealed)' }
```

- Every table row must have the same number of cells as `headers`. Table cells are RichText.
- An image `src` without a leading `/` or `http` is loaded from `public/`.
- Use separate `paragraph` blocks for separate paragraphs.

## 8. Checking your data

```bash
npm run validate
```

This reports errors such as duplicate ids, answer indexes out of range, table rows with the wrong cell count, `relatedTermIds` that point nowhere, and missing required fields. It also warns about things like a missing `explanation`. It exits with code 1 if there are errors. `npm run typecheck` catches type mistakes, such as a misspelled field or wrong `type`. In `npm run dev`, any issues also appear in a banner at the top of the page.

**Before handing off generated data, both commands must pass with 0 errors.**

## 9. Complete minimal example

```ts
// src/courses/chem-110/index.ts
import { defineCourse, defineChapter } from '../../data/define';

const ch01 = defineChapter({
  id: 'ch01',
  number: 1,
  title: 'Atoms',
  terms: [
    { id: 'ch01-proton', term: 'Proton', definition: 'Positively charged particle in the nucleus.' },
    { id: 'ch01-isotope', term: 'Isotope', definition: 'Atoms of one element with different numbers of **neutrons**.' },
  ],
  topics: [
    {
      id: 'ch01-structure',
      title: 'Atomic structure',
      relatedTermIds: ['ch01-proton'],
      blocks: [
        { type: 'paragraph', text: 'An atom has a dense nucleus surrounded by electrons.' },
        { type: 'table', headers: ['Particle', 'Charge'], rows: [['Proton', '+1'], ['Neutron', '0'], ['Electron', '−1']] },
      ],
    },
  ],
  problems: [
    { id: 'ch01-p1', type: 'multiple-choice', difficulty: 'easy', prompt: 'Which particle has no charge?', choices: ['Proton', 'Neutron', 'Electron'], answer: 1, explanation: 'Neutrons are neutral.' },
    { id: 'ch01-p2', type: 'short-answer', prompt: 'Carbon-12 and carbon-14 are examples of what?', acceptedAnswers: ['isotopes', 'isotope'], explanation: 'Same protons, different neutrons.' },
  ],
});

export default defineCourse({ id: 'chem-110', title: 'General Chemistry', code: 'CHEM 110', chapters: [ch01] });
```

The `mock-course` folder has a full example of every field, block and problem type.
