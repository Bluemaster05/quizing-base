import { Link } from 'react-router-dom';
import { courses } from '../data/registry';
import { Rich } from '../components/RichText';
import { Empty } from '../components/Empty';

export function Home() {
  return (
    <main className="container home">
      <header className="page-head">
        <h1>📚 Quizing Base</h1>
        <p className="muted">Pick a course to study.</p>
      </header>
      {courses.length === 0 ? (
        <Empty title="No courses yet">
          Add a folder under <code>src/courses/</code> — see <code>DATA_FORMAT.md</code>.
        </Empty>
      ) : (
        <ul className="grid">
          {courses.map((c) => {
            const count = (k: 'terms' | 'topics' | 'problems') => c.chapters.reduce((n, ch) => n + (ch[k]?.length ?? 0), 0);
            return (
              <li key={c.id}>
                <Link to={`/${c.id}`} className="card course-card" style={c.color ? { borderTopColor: c.color } : undefined}>
                  <div className="course-card-meta">
                    {c.code && <span className="badge">{c.code}</span>}
                    {c.term && <span className="muted small">{c.term}</span>}
                  </div>
                  <h2>{c.title}</h2>
                  {c.description && <p className="muted"><Rich text={c.description} /></p>}
                  <p className="small muted">
                    {c.chapters.length} chapters · {count('terms')} terms · {count('topics')} topics · {count('problems')} problems
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
