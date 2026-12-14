import { Fragment } from 'react';
import { Link, NavLink, Outlet, useParams } from 'react-router-dom';
import { getCourse } from '../data/registry';
import { Icon, type IconName } from '../components/Icon';
import { ScopePicker } from '../components/ScopePicker';
import { ScopeProvider, scopeKey, useScope } from '../components/ScopeContext';
import { Empty } from '../components/Empty';

const SECTIONS: { to: string; label: string; icon: IconName; count?: 'terms' | 'topics' | 'problems' | 'flashcards' }[] = [
  { to: '', label: 'Overview', icon: 'overview' },
  { to: 'terms', label: 'Terms', icon: 'terms', count: 'terms' },
  { to: 'topics', label: 'Topics', icon: 'topics', count: 'topics' },
  { to: 'practice', label: 'Practice', icon: 'practice', count: 'problems' },
  { to: 'flashcards', label: 'Cards', icon: 'cards', count: 'flashcards' },
];

export function CourseLayout() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  if (!course) {
    return (
      <main className="container">
        <Empty title="Course not found">
          <Link to="/">Back to all courses</Link>
        </Empty>
      </main>
    );
  }
  return (
    <ScopeProvider course={course}>
      <CourseShell />
    </ScopeProvider>
  );
}

function CourseShell() {
  const scope = useScope();
  const { course, data, search } = scope;
  return (
    <div className="course-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="icon-btn" aria-label="All courses">
            <Icon name="back" />
          </Link>
          <Link to={`/${course.id}${search}`} className="topbar-title">
            {course.code && <span className="topbar-code">{course.code}</span>}
            <span className="truncate">{course.title}</span>
          </Link>
        </div>
        <nav className="section-nav" aria-label="Sections">
          {SECTIONS.map((s) => (
            <NavLink key={s.to} to={`/${course.id}${s.to ? '/' + s.to : ''}${search}`} end={s.to === ''} className="section-link">
              <Icon name={s.icon} />
              <span className="section-label">{s.label}</span>
              {s.count && <span className="section-count">{data[s.count].length}</span>}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="container">
        <ScopePicker />
        {/* Remount pages when the chapter scope changes, resetting quiz/deck state. */}
        <Fragment key={scopeKey(scope)}>
          <Outlet />
        </Fragment>
      </main>
    </div>
  );
}
