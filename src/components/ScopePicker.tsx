import { chapterLabel, scopeLabel } from '../data/scope';
import { useScope } from './ScopeContext';

/**
 * Chapter chips. Tapping a chip while studying the whole course focuses
 * that one chapter; otherwise it toggles the chapter in/out of the set.
 */
export function ScopePicker() {
  const { course, data, selectedIds, setChapters } = useScope();
  if (course.chapters.length < 2) return null;
  const selected = new Set(data.isFullCourse ? [] : selectedIds);

  const toggle = (id: string) => {
    if (data.isFullCourse) return setChapters([id]);
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChapters([...next]); // empty → whole course
  };

  return (
    <section className="scope" aria-label="Chapters in scope">
      <div className="scope-label">
        <span className="muted">Studying</span> <strong>{scopeLabel(data)}</strong>
        {!data.isFullCourse && data.chapters.length > 1 && (
          <span className="muted scope-names"> — {data.chapters.map((c) => chapterLabel(c)).join(', ')}</span>
        )}
      </div>
      <div className="chips" role="group">
        <button type="button" className="chip" aria-pressed={data.isFullCourse} onClick={() => setChapters([])}>
          All
        </button>
        {course.chapters.map((c) => (
          <button
            key={c.id}
            type="button"
            className="chip"
            aria-pressed={selected.has(c.id)}
            title={c.title}
            onClick={() => toggle(c.id)}
          >
            {chapterLabel(c)}
          </button>
        ))}
      </div>
    </section>
  );
}
