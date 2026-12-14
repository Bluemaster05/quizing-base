import { defineChapter } from '../../data/define';

/** A "typical" chapter: moderate amounts of every unit and every problem type. */
export default defineChapter({
  id: 'ch01',
  number: 1,
  title: 'Foundations of Learning',
  summary: 'How memory works and why **active recall** beats re-reading.',
  terms: [
    { id: 'ch01-active-recall', term: 'Active recall', definition: 'Retrieving information from memory *without* looking at it, e.g. answering a question before checking notes.', example: 'Covering the answer on a flashcard and saying it out loud first.', tags: ['technique'] },
    { id: 'ch01-spaced-repetition', term: 'Spaced repetition', definition: 'Reviewing material at increasing intervals so each review happens just before you would forget.', aliases: ['SRS', 'spacing'] },
    { id: 'ch01-forgetting-curve', term: 'Forgetting curve', definition: 'The roughly exponential drop in retention over time after learning something, first described by Ebbinghaus.' },
    { id: 'ch01-interleaving', term: 'Interleaving', definition: 'Mixing different topics or problem types within one study session instead of practicing one type in a block.' },
    { id: 'ch01-elaboration', term: 'Elaboration', definition: 'Explaining *how* and *why* ideas connect, adding detail that links new material to what you already know.' },
    { id: 'ch01-working-memory', term: 'Working memory', definition: 'The small, short-lived mental workspace (≈4 chunks) used to hold and manipulate information.' },
    { id: 'ch01-metacognition', term: 'Metacognition', definition: 'Thinking about your own thinking — judging what you know and choosing how to study.' },
    { id: 'ch01-desirable-difficulty', term: 'Desirable difficulty', definition: 'A study condition that feels harder in the moment but improves long-term retention.', example: 'Testing yourself instead of re-reading.' },
  ],
  topics: [
    {
      id: 'ch01-why-recall',
      title: 'Why active recall works',
      summary: 'Retrieval strengthens memory more than review.',
      relatedTermIds: ['ch01-active-recall', 'ch01-desirable-difficulty'],
      blocks: [
        { type: 'paragraph', text: 'Every time you **retrieve** a memory, you make it easier to retrieve again. Re-reading feels productive because the material looks familiar, but familiarity is not the same as being able to produce the answer.' },
        { type: 'callout', variant: 'tip', text: 'After reading a section, close the book and write down everything you remember. Then check.' },
        { type: 'list', items: ['Ask yourself questions before looking at notes.', 'Use flashcards — but say the answer *before* flipping.', 'Do practice problems without the worked examples open.'] },
      ],
    },
    {
      id: 'ch01-spacing',
      title: 'Spacing your reviews',
      summary: 'When you review matters as much as how much.',
      relatedTermIds: ['ch01-spaced-repetition', 'ch01-forgetting-curve'],
      blocks: [
        { type: 'paragraph', text: 'The forgetting curve drops fastest right after learning. Each successful review flattens the curve, so the next review can wait longer.' },
        { type: 'heading', text: 'A simple schedule' },
        { type: 'list', ordered: true, items: ['Same day as the lecture', 'One day later', 'Three days later', 'One week later', 'Before the exam'] },
        { type: 'example', title: 'Worked example', problem: 'Your exam is in 10 days and you learn a topic today. When should you review it?', solution: 'Roughly days **1, 3, 7** and **9** — each gap a bit longer than the last, with one final review right before the exam.' },
      ],
    },
    {
      id: 'ch01-interleave',
      title: 'Interleaving vs. blocking',
      blocks: [
        { type: 'paragraph', text: 'Blocked practice (AAA BBB CCC) feels smoother, but interleaved practice (ABC BCA CAB) forces you to pick the right strategy each time — which is exactly what an exam asks you to do.' },
        { type: 'table', headers: ['', 'Blocked', 'Interleaved'], rows: [['Feels', 'Easy, fluent', 'Harder'], ['Short-term score', 'Higher', 'Lower'], ['Exam score', 'Lower', '**Higher**']] },
      ],
    },
  ],
  problems: [
    { id: 'ch01-p1', type: 'multiple-choice', difficulty: 'easy', prompt: 'Which study method is an example of **active recall**?', choices: ['Highlighting the textbook', 'Re-reading lecture notes', 'Answering practice questions from memory', 'Copying notes neatly'], answer: 2, explanation: 'Active recall means *producing* the answer from memory. The others are passive review.' },
    { id: 'ch01-p2', type: 'true-false', difficulty: 'easy', prompt: 'Re-reading is generally more effective than self-testing for long-term retention.', answer: false, explanation: 'Self-testing (retrieval practice) consistently beats re-reading in studies of long-term retention.' },
    { id: 'ch01-p3', type: 'multi-select', difficulty: 'medium', prompt: 'Select **all** of the following that are desirable difficulties.', choices: ['Spacing reviews out', 'Interleaving problem types', 'Studying with music on', 'Testing yourself'], answers: [0, 1, 3], explanation: 'Spacing, interleaving and testing make study feel harder but improve retention. Background music is just a distraction.' },
    { id: 'ch01-p4', type: 'short-answer', difficulty: 'easy', prompt: 'Whose name is associated with the forgetting curve?', acceptedAnswers: ['Ebbinghaus', 'Hermann Ebbinghaus'], hint: 'A 19th-century German psychologist.', explanation: 'Hermann Ebbinghaus measured his own forgetting of nonsense syllables in the 1880s.' },
    { id: 'ch01-p5', type: 'free-response', difficulty: 'hard', prompt: 'Explain in two or three sentences why interleaving improves exam performance even though it feels harder.', modelAnswer: 'Interleaving forces you to **choose** the right strategy for each problem, not just execute one you already know is needed. Exams mix problem types, so interleaved practice matches the test conditions. The extra effort is a *desirable difficulty* that strengthens retrieval.', rubric: ['Mentions choosing / discriminating between strategies', 'Connects to how exams are mixed', 'Mentions desirable difficulty or stronger retrieval'], explanation: 'Self-grade against the rubric — hitting two of three points is a solid answer.' },
    { id: 'ch01-p6', type: 'multiple-choice', difficulty: 'medium', prompt: 'Working memory can hold roughly how many chunks at once?', choices: ['About 4', 'About 12', 'About 40', 'Unlimited'], answer: 0, explanation: 'Modern estimates put working memory capacity around **4 chunks** (older estimates said 7 ± 2).' },
    { id: 'ch01-p7', type: 'true-false', difficulty: 'medium', prompt: 'Each successful review makes the forgetting curve flatter.', answer: true, explanation: 'That is the core idea behind spaced repetition.' },
    { id: 'ch01-p8', type: 'short-answer', difficulty: 'medium', prompt: 'What is the one-word name for “thinking about your own thinking”?', acceptedAnswers: ['metacognition'], explanation: '**Metacognition** — e.g. noticing you can\'t explain a topic and deciding to review it.' },
  ],
  flashcards: [
    { id: 'ch01-f1', front: 'Name three evidence-based study techniques', back: 'Active recall, spaced repetition, interleaving (also: elaboration, concrete examples, dual coding)' },
    { id: 'ch01-f2', front: 'Why does re-reading feel effective?', back: 'It creates **familiarity**, which is easily mistaken for being able to recall the material.' },
    { id: 'ch01-f3', front: 'Blocked vs. interleaved: which scores higher on the exam?', back: 'Interleaved' },
  ],
});
