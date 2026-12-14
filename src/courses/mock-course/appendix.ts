import { defineChapter } from '../../data/define';

/** An un-numbered chapter: checks labels fall back to the title. */
export default defineChapter({
  id: 'appendix',
  title: 'Appendix',
  summary: 'Reference material without a chapter number.',
  topics: [
    {
      id: 'appendix-cheatsheet',
      title: 'Exam-week cheat sheet',
      blocks: [
        { type: 'list', ordered: true, items: ['Sleep — memory consolidates overnight.', 'Do one mixed practice test per day.', 'Review only the cards you still miss.'] },
        { type: 'callout', variant: 'important', text: 'Don\'t pull an all-nighter: sleep loss hurts recall more than the extra hours help.' },
      ],
    },
  ],
  problems: [
    { id: 'appendix-p1', type: 'multiple-choice', difficulty: 'easy', prompt: 'The night before an exam you should usually…', choices: ['Stay up all night', 'Get a full night of sleep'], answer: 1, explanation: 'Sleep consolidates memory.' },
  ],
});
