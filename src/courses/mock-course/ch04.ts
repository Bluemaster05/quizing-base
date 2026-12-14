import { defineChapter } from '../../data/define';

/**
 * Terms-only chapter: focus on it alone to check the empty states of
 * Topics and Practice. Terms opt out of flashcards here except one.
 */
export default defineChapter({
  id: 'ch04',
  number: 4,
  title: 'Vocabulary Only',
  summary: 'This chapter has terms but no topics or problems — select it alone to see empty states.',
  terms: [
    { id: 'ch04-alpha', term: 'Alpha', definition: 'First letter of the Greek alphabet.', flashcard: false },
    { id: 'ch04-beta', term: 'Beta', definition: 'Second letter of the Greek alphabet.', flashcard: false },
    { id: 'ch04-gamma', term: 'Gamma', definition: 'Third letter of the Greek alphabet.', tags: ['greek'] },
    { id: 'ch04-delta', term: 'Delta', definition: 'Fourth letter; also means “change in” (Δx).', flashcard: false },
  ],
});
