import { defineChapter } from '../../data/define';

/**
 * Stress-test chapter: very long titles, terms, definitions and prompts,
 * wide tables, long code lines, many choices, and every content block type.
 * Use it to check that nothing overflows on a 320–375px wide phone.
 */
export default defineChapter({
  id: 'ch02',
  number: 2,
  title: 'Stress Test: An Unusually Long Chapter Title That Should Wrap Gracefully on Small Screens',
  summary: 'Long strings, wide tables and big code blocks. If anything here causes sideways scrolling of the whole page on a phone, that is a layout bug.',
  terms: [
    { id: 'ch02-long-term', term: 'Pneumonoultramicroscopicsilicovolcanoconiosis', definition: 'A deliberately enormous single word with no spaces, used to make sure long unbreakable strings wrap instead of overflowing the card.' },
    { id: 'ch02-long-phrase', term: 'The extremely long multi-word term that keeps going far past where a normal glossary heading would end', definition: 'Tests that a long term heading wraps across several lines and the chapter badge still lines up.', aliases: ['long phrase', 'LMWT'] },
    {
      id: 'ch02-long-def',
      term: 'Long definition',
      definition:
        'This definition is intentionally several sentences long. It checks paragraph line-height, comfortable reading width and spacing between cards. Students will often paste in definitions straight from a textbook, which can easily run to a hundred words or more, so the glossary must stay readable when that happens. It also includes `inline code`, **bold text**, *italic text*, and a [link to example.com](https://example.com) so formatting can be checked in context.\nThis sentence follows a single line break.',
      example: 'An example that is also fairly long, to see how the indented example area handles wrapping across multiple lines on narrow screens.',
    },
    { id: 'ch02-url', term: 'URL', definition: 'https://example.com/a/very/long/path/that/has/no/natural/break/points/at/all/index.html?query=string&another=value', flashcard: false },
    { id: 'ch02-symbols', term: 'Σ, π, ∫, ≤ and → symbols', definition: 'Unicode math symbols like Σx², π ≈ 3.14159, ∫ f(x) dx, a ≤ b and A → B should render cleanly without any special math support.' },
  ],
  topics: [
    {
      id: 'ch02-all-blocks',
      title: 'Every content block type',
      summary: 'paragraph, heading, list, callout ×4, code, table, image and example.',
      relatedTermIds: ['ch02-long-term', 'ch01-active-recall'],
      blocks: [
        { type: 'paragraph', text: 'A normal paragraph with **bold**, *italic*, _underscore italic_, `code`, and a [link](https://example.com). snake_case_words should **not** turn italic.' },
        { type: 'heading', text: 'A heading block' },
        { type: 'list', items: ['Unordered item one', 'Item two with **bold**', 'A much longer third item that wraps onto multiple lines on narrow phone screens to check the hanging indent of the bullet.'] },
        { type: 'list', ordered: true, items: ['First', 'Second', 'Third'] },
        { type: 'callout', variant: 'note', text: 'A note callout using the default title.' },
        { type: 'callout', variant: 'tip', title: 'Custom tip title', text: 'A tip callout with a custom title.' },
        { type: 'callout', variant: 'warning', text: 'A warning callout. Common mistakes go here.' },
        { type: 'callout', variant: 'important', text: 'An important callout. Exam-critical facts go here.' },
        {
          type: 'code',
          language: 'ts',
          caption: 'A code block with one very long line that must scroll inside its box, not the page.',
          code: `function retention(daysSinceReview: number, stability: number): number {\n  return Math.exp(-daysSinceReview / stability); // this comment is deliberately long so the line overflows a phone screen width\n}\n\nconsole.log(retention(3, 5).toFixed(2));`,
        },
        {
          type: 'table',
          caption: 'A wide table (7 columns) that should scroll horizontally inside its frame.',
          headers: ['Technique', 'Effort', 'Retention', 'Best for', 'Time per session', 'Evidence', 'Notes'],
          rows: [
            ['Active recall', 'High', 'Very high', 'Facts & concepts', '20–30 min', 'Strong', 'Works with any subject'],
            ['Spaced repetition', 'Medium', 'Very high', 'Vocabulary', '10–15 min', 'Strong', 'Needs a schedule'],
            ['Highlighting', 'Low', 'Low', 'First pass only', 'n/a', 'Weak', 'Feels productive, is not'],
          ],
        },
        { type: 'image', src: 'mock/diagram.svg', alt: 'A placeholder diagram showing three boxes connected by arrows', caption: 'Images come from `public/` (here `public/mock/diagram.svg`).' },
        { type: 'example', problem: 'A worked example with a hidden solution. What is 12 × 12?', solution: '**144.** The solution stays hidden until revealed, so you can try it first.' },
      ],
    },
    {
      id: 'ch02-wall-of-text',
      title: 'A wall of text',
      summary: 'Many paragraphs to test long-form reading on mobile.',
      blocks: Array.from({ length: 6 }, (_, i) => ({
        type: 'paragraph' as const,
        text: `Paragraph ${i + 1}. Long-form explanations should be comfortable to read on a phone: a readable font size, generous line height, and no need to zoom. This paragraph repeats so the topic is tall enough to test scrolling, the sticky header and the fixed bottom navigation, which must never cover the last lines of content.`,
      })),
    },
  ],
  problems: [
    {
      id: 'ch02-p1',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt: 'This is a very long question prompt meant to test wrapping. Imagine a word problem with a lot of setup: a student studies for 45 minutes a day, alternates between three subjects, reviews flashcards at increasing intervals and takes a practice test every Friday. Which of the following best describes the student’s strategy?',
      choices: [
        'Blocked practice with massed repetition, because each subject is studied in a single long session',
        'Interleaved, spaced practice with regular retrieval — the subjects are mixed, reviews are spread out, and self-testing happens weekly',
        'Passive review, since flashcards do not count as retrieval practice',
        'Cramming',
        'None of the above, because the description does not contain enough information to decide',
        'A deliberately long sixth option to check that six or more choices still fit and the letter badges stay aligned with multi-line text',
      ],
      answer: 1,
      explanation: 'Alternating subjects = **interleaving**; increasing intervals = **spacing**; practice tests = **retrieval**.',
    },
    {
      id: 'ch02-p2',
      type: 'short-answer',
      difficulty: 'medium',
      prompt: 'Using the table below, which technique has **weak** evidence?',
      context: [
        { type: 'table', headers: ['Technique', 'Evidence'], rows: [['Active recall', 'Strong'], ['Spaced repetition', 'Strong'], ['Highlighting', 'Weak']] },
      ],
      acceptedAnswers: ['highlighting'],
      explanation: 'Highlighting is the only row marked *Weak*.',
    },
    {
      id: 'ch02-p3',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'What does this code print?',
      context: [{ type: 'code', language: 'js', code: 'const xs = [3, 1, 2];\nconsole.log(xs.sort().join("-"));' }],
      choices: ['`3-1-2`', '`1-2-3`', '`3-2-1`', 'It throws an error'],
      answer: 1,
      explanation: '`sort()` sorts in place (as strings by default, which works for single digits), then `join("-")` gives `1-2-3`.',
    },
    {
      id: 'ch02-p4',
      type: 'free-response',
      prompt: 'A free-response problem with no difficulty, no rubric and no explanation — the minimum allowed.',
      modelAnswer: 'Any reasonable answer.',
    },
  ],
  flashcards: [
    {
      id: 'ch02-f1',
      front: 'A flashcard whose back is very long',
      back: 'The back of this card contains a long paragraph of text to verify that the card grows to fit its content rather than clipping it. Both faces share the same grid cell, so the card takes the height of the taller face. This keeps the flip animation smooth while still showing everything. It should remain readable on a small phone screen without needing to zoom in, and it should not push the Again / Got it buttons off screen on a typical phone.',
    },
    { id: 'ch02-f2', front: 'Pneumonoultramicroscopicsilicovolcanoconiosis', back: 'A long unbreakable word on the front face.' },
  ],
});
