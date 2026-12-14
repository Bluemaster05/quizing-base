import { defineCourse } from '../../data/define';
import ch01 from './ch01';
import ch02 from './ch02';
import ch03 from './ch03';
import ch04 from './ch04';
import appendix from './appendix';

/**
 * Mock Course — test data for checking layouts on phones and desktops.
 * Each chapter exercises different edge cases (see the comment at the top
 * of each chapter file). Safe to delete once real courses exist.
 */
export default defineCourse({
  id: 'mock-course',
  title: 'Mock Course',
  code: 'MOCK 101',
  term: 'Test data',
  description: 'Sample content covering every unit, problem type and content block — for testing view sizes.',
  chapters: [ch01, ch02, ch03, ch04, appendix],
});
