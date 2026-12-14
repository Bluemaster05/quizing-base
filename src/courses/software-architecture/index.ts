import { defineCourse } from '../../data/define';
import ch01 from './ch01';
import ch02 from './ch02';
import ch03 from './ch03';
import ch04 from './ch04';
import ch05 from './ch05';
import ch06 from './ch06';
import ch07 from './ch07';
import ch08 from './ch08';
import ch09 from './ch09';
import ch10 from './ch10';
import ch11 from './ch11';

export default defineCourse({
  id: 'software-architecture',
  title: 'Software Architecture',
  description:
    'Building at agentic speed without breaking production: Part I covers the AI delivery pipeline (Ch 1–4), and Part II analyzes real postmortems across concurrency, consensus, contracts, databases, data retention, multi-tenancy, and supply-chain security (Ch 5–11).',
  color: '#4f46e5',
  settings: { termsAsFlashcards: true },
  chapters: [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10, ch11],
});
