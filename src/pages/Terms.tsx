import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useScope } from '../components/ScopeContext';
import { Rich } from '../components/RichText';
import { Empty } from '../components/Empty';
import { Icon } from '../components/Icon';
import { chapterLabel, type Scoped } from '../data/scope';
import type { Term } from '../data/schema';

type Sort = 'chapter' | 'alpha';

export function Terms() {
  const { data } = useScope();
  const [params] = useSearchParams();
  const focus = params.get('focus');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('chapter');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = data.terms;
    if (q) {
      list = list.filter(({ item: t }) =>
        [t.term, t.definition, t.example ?? '', ...(t.aliases ?? []), ...(t.tags ?? [])].some((s) => s.toLowerCase().includes(q)),
      );
    }
    if (sort === 'alpha') list = [...list].sort((a, b) => a.item.term.localeCompare(b.item.term));
    return list;
  }, [data.terms, query, sort]);

  useEffect(() => {
    if (!focus) return;
    const el = document.getElementById(`term-${focus}`);
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [focus]);

  if (data.terms.length === 0) return <Empty title="No terms in this scope">Try selecting other chapters.</Empty>;

  const groups: { label: string; items: Scoped<Term>[] }[] = [];
  if (sort === 'chapter' && data.chapters.length > 1) {
    for (const s of filtered) {
      const label = chapterLabel(s.chapter, true);
      if (groups.at(-1)?.label !== label) groups.push({ label, items: [] });
      groups.at(-1)!.items.push(s);
    }
  } else groups.push({ label: '', items: filtered });

  return (
    <>
      <div className="toolbar">
        <label className="search">
          <Icon name="search" size={18} />
          <input type="search" placeholder={`Search ${data.terms.length} terms`} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search terms" />
        </label>
        <div className="segmented" role="group" aria-label="Sort">
          <button type="button" aria-pressed={sort === 'chapter'} onClick={() => setSort('chapter')}>By chapter</button>
          <button type="button" aria-pressed={sort === 'alpha'} onClick={() => setSort('alpha')}>A–Z</button>
        </div>
      </div>

      {filtered.length === 0 && <Empty title={`No terms match “${query}”`} />}

      {groups.map((g) => (
        <section key={g.label || 'all'}>
          {g.label && <h2 className="section-title">{g.label}</h2>}
          <dl className="term-list">
            {g.items.map(({ item: t, chapter }) => (
              <div key={t.id} id={`term-${t.id}`} className={`card term ${focus === t.id ? 'is-focus' : ''}`}>
                <dt>
                  <span className="term-name">{t.term}</span>
                  {t.aliases && t.aliases.length > 0 && <span className="muted small"> ({t.aliases.join(', ')})</span>}
                  {(sort === 'alpha' || data.chapters.length === 1) && data.course.chapters.length > 1 && (
                    <span className="badge badge-soft">{chapterLabel(chapter)}</span>
                  )}
                </dt>
                <dd>
                  <Rich text={t.definition} />
                  {t.example && <div className="term-example"><em>Example:</em> <Rich text={t.example} /></div>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  );
}
