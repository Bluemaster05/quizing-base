import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScope } from '../components/ScopeContext';
import { ContentBlocks } from '../components/ContentBlocks';
import { Rich } from '../components/RichText';
import { Empty } from '../components/Empty';
import { Icon } from '../components/Icon';
import { chapterLabel, selectScope } from '../data/scope';

export function Topics() {
  const { course, data, search } = useScope();
  const [open, setOpen] = useState<Set<string>>(() => new Set(data.topics.length === 1 ? [data.topics[0].item.id] : []));

  // Related terms may live in any chapter, so look them up course-wide.
  const allTerms = useMemo(() => new Map(selectScope(course).terms.map((t) => [t.item.id, t])), [course]);

  if (data.topics.length === 0) return <Empty title="No topics in this scope">Try selecting other chapters.</Empty>;

  const allOpen = open.size === data.topics.length;
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <>
      <div className="toolbar toolbar-end">
        <button type="button" className="btn btn-small btn-ghost" onClick={() => setOpen(allOpen ? new Set() : new Set(data.topics.map((t) => t.item.id)))}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="topic-list">
        {data.topics.map(({ item: t, chapter }) => {
          const isOpen = open.has(t.id);
          const bodyId = `topic-body-${t.id}`;
          return (
            <article key={t.id} className={`card topic ${isOpen ? 'is-open' : ''}`}>
              <h2 className="topic-head">
                <button type="button" aria-expanded={isOpen} aria-controls={bodyId} onClick={() => toggle(t.id)}>
                  <span className="topic-head-text">
                    {course.chapters.length > 1 && <span className="small muted">{chapterLabel(chapter)}</span>}
                    <span className="topic-title">{t.title}</span>
                    {t.summary && <span className="topic-summary muted"><Rich text={t.summary} /></span>}
                  </span>
                  <Icon name="chevron" className="chevron" />
                </button>
              </h2>
              {isOpen && (
                <div id={bodyId} className="topic-body">
                  <ContentBlocks blocks={t.blocks} />
                  {t.relatedTermIds && t.relatedTermIds.length > 0 && (
                    <div className="related">
                      <span className="small muted">Related terms</span>
                      <div className="chips chips-wrap">
                        {t.relatedTermIds.map((id) => {
                          const term = allTerms.get(id);
                          if (!term) return null;
                          // Link within the current scope when possible, otherwise to the term's chapter.
                          const inScope = data.chapters.some((c) => c.id === term.chapter.id);
                          const qs = inScope ? (search ? `${search}&` : '?') : `?ch=${term.chapter.id}&`;
                          return (
                            <Link key={id} className="chip" to={`/${course.id}/terms${qs}focus=${id}`}>
                              {term.item.term}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
