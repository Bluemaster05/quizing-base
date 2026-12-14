import { Link } from 'react-router-dom';
import { useScope } from '../components/ScopeContext';
import { Rich } from '../components/RichText';
import { Icon, type IconName } from '../components/Icon';
import { chapterLabel } from '../data/scope';
import { useProgress } from '../lib/progress';

export function Overview() {
  const { course, data, search, setChapters } = useScope();
  const progress = useProgress(course.id);
  const base = `/${course.id}`;

  const known = data.flashcards.filter((f) => progress.cards[f.item.id] === 'known').length;
  const solved = data.problems.filter((p) => progress.problems[p.item.id]?.lastCorrect).length;
  const inScope = new Set(data.chapters.map((c) => c.id));

  const tiles: { to: string; icon: IconName; label: string; value: number; sub?: string }[] = [
    { to: 'terms', icon: 'terms', label: 'Terms', value: data.terms.length },
    { to: 'topics', icon: 'topics', label: 'Topics', value: data.topics.length },
    { to: 'practice', icon: 'practice', label: 'Problems', value: data.problems.length, sub: data.problems.length ? `${solved} correct` : undefined },
    { to: 'flashcards', icon: 'cards', label: 'Flashcards', value: data.flashcards.length, sub: data.flashcards.length ? `${known} known` : undefined },
  ];

  return (
    <>
      <header className="page-head">
        <div className="course-card-meta">
          {course.code && <span className="badge">{course.code}</span>}
          {course.term && <span className="muted small">{course.term}</span>}
        </div>
        <h1>{data.chapters.length === 1 && !data.isFullCourse ? data.chapters[0].title : course.title}</h1>
        <p className="muted">
          <Rich text={data.chapters.length === 1 && !data.isFullCourse ? data.chapters[0].summary : course.description} />
        </p>
      </header>

      <div className="tiles">
        {tiles.map((t) => (
          <Link key={t.to} to={`${base}/${t.to}${search}`} className="card tile">
            <Icon name={t.icon} />
            <span className="tile-value">{t.value}</span>
            <span className="tile-label">{t.label}</span>
            {t.sub && <span className="tile-sub">{t.sub}</span>}
          </Link>
        ))}
      </div>

      <h2 className="section-title">Chapters</h2>
      <ul className="chapter-list">
        {course.chapters.map((ch) => {
          const n = (k: 'terms' | 'topics' | 'problems' | 'flashcards') => ch[k]?.length ?? 0;
          const active = inScope.has(ch.id);
          return (
            <li key={ch.id} className={`card chapter-card ${active ? '' : 'is-out'}`}>
              <div className="chapter-card-body">
                <div className="small muted">{chapterLabel(ch)}</div>
                <h3>{ch.title}</h3>
                {ch.summary && <p className="muted small"><Rich text={ch.summary} /></p>}
                <p className="small muted counts">
                  {n('terms')} terms · {n('topics')} topics · {n('problems')} problems · {n('flashcards')} cards
                </p>
              </div>
              {!(data.chapters.length === 1 && active) && (
                <button type="button" className="btn btn-small" onClick={() => setChapters([ch.id])}>
                  Focus
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
