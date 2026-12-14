# Quizing Base

A reusable, data-driven study app for class tests. Each course is a set of plain TypeScript objects. The app generates glossaries, topic explanations, practice quizzes and flashcards from them, and works on phones as well as desktops.

Built with Vite, React, TypeScript and React Router.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173 (also on your LAN, so you can open it on your phone)
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload. Data problems appear as a banner |
| `npm run build` | Typecheck, then build a static site into `dist/` |
| `npm run preview` | Serve the built site |
| `npm run validate` | Check all course data for mistakes |
| `npm run typecheck` | TypeScript only |
| `npm test` | Unit tests (Vitest) |

## Adding a course

1. Create `src/courses/<course-id>/index.ts` that does `export default defineCourse({...})`.
2. That's it. The course is discovered automatically.

The full data spec, with examples for every field, is in **[DATA_FORMAT.md](DATA_FORMAT.md)**. Hand that file to whoever (or whatever agent) is generating content. `src/courses/mock-course/` exercises every feature and edge case and can be deleted once real courses exist.

## Scopes

Every section works on a **scope**: the whole course, one chapter, or any set of chapters. Pick chapters with the chips at the top of the page. The scope lives in the URL, so it can be bookmarked:

```
#/bio-101                         overview of the whole course
#/bio-101/practice?ch=ch03        quiz on chapter 3 only
#/bio-101/flashcards?ch=ch01,ch04 flashcards for chapters 1 and 4
```

## Sections

- **Overview:** counts and progress for the scope, plus a chapter list with a *Focus* button for each chapter.
- **Terms:** searchable glossary, grouped by chapter or sorted A–Z.
- **Topics:** expandable explanations built from content blocks, with links to related terms.
- **Practice:** configurable quizzes (difficulty, type, count, shuffle, or only questions you haven't answered correctly yet). You get instant feedback with explanations, a score at the end, and the option to retry the ones you missed.
- **Cards:** tap to flip, swipe right or left (or press → / ←) to mark *got it* or *again*. "Again" cards come back at the end of the deck. Progress is saved per device in `localStorage`.

## Project layout

```
src/
  data/        schema.ts (the data standard), define.ts, registry.ts (auto-discovery),
               scope.ts (chapter selection), validate.ts
  courses/     one folder per course
  components/  RichText, ContentBlocks, ProblemCard, ScopePicker, …
  pages/       Home, CourseLayout, Overview, Terms, Topics, Practice, Flashcards
  lib/         grading, progress (localStorage), shuffle
scripts/       validate.ts
DATA_FORMAT.md
```

## Deploying to GitHub Pages

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and publishes the site on every push to `main`. It also runs `validate` and the tests first, so broken course data never goes live.

One-time setup:

1. On GitHub, open the repo, go to **Settings → Pages**, and set **Source** to **GitHub Actions**.
   - Pages on a **private** repo needs a paid GitHub plan (Pro, Team or Enterprise). On a free account, make the repo public.
2. Push to `main`, or run the workflow by hand from the **Actions** tab.
3. The site goes live at `https://<user>.github.io/<repo>/`.

The build uses hash routing (`#/…`) and relative asset paths, so it needs no extra configuration. The same `dist/` folder works on any static host (Netlify, Cloudflare Pages, …).
