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
import appendix from './appendix';

export default defineCourse({
  id: 'christian-ethics',
  title: 'Christian Ethics',
  code: 'RELT 373',
  term: 'Fall 2026',
  description:
    'End-term study guide for Dr. Stephen Bauer’s Christian Ethics (RELT 373): secular ethical schools (Antinomianism, Egoism, Utilitarianism, Evolutionary Ethics), applied moral issues (Abortion, Euthanasia, Homosexuality, Race, Ethics in 2050, Bioethics, and Economics & Scripture), plus a quick-refresher appendix on midterm foundations.',
  color: '#0d9488',
  settings: { termsAsFlashcards: true },
  chapters: [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, appendix],
});
