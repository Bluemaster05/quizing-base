import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { dataIssues } from './data/registry';
import { Home } from './pages/Home';
import { CourseLayout } from './pages/CourseLayout';
import { Overview } from './pages/Overview';
import { Terms } from './pages/Terms';
import { Topics } from './pages/Topics';
import { Practice } from './pages/Practice';
import { Flashcards } from './pages/Flashcards';

/**
 * Routes (hash-based so the build works on any static host):
 *   #/                         all courses
 *   #/:courseId                overview      ┐
 *   #/:courseId/terms          glossary      │ add ?ch=ch01,ch03 to scope
 *   #/:courseId/topics         explanations  │ to specific chapters
 *   #/:courseId/practice       quiz          │
 *   #/:courseId/flashcards     flashcards    ┘
 */
export function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <DataIssuesBanner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:courseId" element={<CourseLayout />}>
          <Route index element={<Overview />} />
          <Route path="terms" element={<Terms />} />
          <Route path="topics" element={<Topics />} />
          <Route path="practice" element={<Practice />} />
          <Route path="flashcards" element={<Flashcards />} />
        </Route>
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** Dev-only: lists data errors so they're fixed before deploy (warnings: `npm run validate`). */
function DataIssuesBanner() {
  const errors = dataIssues.filter((i) => i.level === 'error');
  if (errors.length === 0) return null;
  return (
    <details className="data-issues">
      <summary>
        Course data has {errors.length} error(s) — run <code>npm run validate</code>
      </summary>
      <ul>
        {errors.map((i, n) => (
          <li key={n}>
            <strong>{i.level}</strong> {i.path}: {i.message}
          </li>
        ))}
      </ul>
    </details>
  );
}
