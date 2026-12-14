import { defineChapter } from '../../data/define';

/** Sparse chapter: the shortest possible content, one item per unit. */
export default defineChapter({
  id: 'ch03',
  number: 3,
  title: 'Short',
  summary: 'Tiny.',
  terms: [{ id: 'ch03-a', term: 'A', definition: 'B.' }],
  topics: [{ id: 'ch03-t', title: 'Tiny topic', blocks: [{ type: 'paragraph', text: 'One line.' }] }],
  problems: [{ id: 'ch03-p1', type: 'true-false', prompt: 'Yes?', answer: true, explanation: 'Yes.' }],
  flashcards: [{ id: 'ch03-f1', front: '1', back: '2' }],
});
