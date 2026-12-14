import { useMemo, useState } from 'react';
import { useScope } from '../components/ScopeContext';
import { ProblemCard } from '../components/ProblemCard';
import { Empty } from '../components/Empty';
import { Icon } from '../components/Icon';
import { Rich } from '../components/RichText';
import { PROBLEM_TYPE_LABELS, type Difficulty, type PracticeProblem, type ProblemType } from '../data/schema';
import type { Scoped } from '../data/scope';
import { shuffle } from '../lib/shuffle';
import { recordProblem, resetProgress, useProgress } from '../lib/progress';

type Which = 'all' | 'unsolved';
type Session = { queue: Scoped<PracticeProblem>[]; index: number; results: Record<string, boolean> };

const COUNTS = [5, 10, 20, 0] as const; // 0 = all
const DIFFS: Difficulty[] = ['easy', 'medium', 'hard'];

export function Practice() {
  const { course, data } = useScope();
  const progress = useProgress(course.id);

  const [which, setWhich] = useState<Which>('all');
  const [diffs, setDiffs] = useState<Set<Difficulty>>(new Set());
  const [types, setTypes] = useState<Set<ProblemType>>(new Set());
  const [count, setCount] = useState<number>(10);
  const [doShuffle, setDoShuffle] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [finished, setFinished] = useState(false);

  const presentTypes = useMemo(() => [...new Set(data.problems.map((p) => p.item.type))], [data.problems]);
  const presentDiffs = useMemo(() => DIFFS.filter((d) => data.problems.some((p) => p.item.difficulty === d)), [data.problems]);

  const pool = useMemo(
    () =>
      data.problems.filter(({ item: p }) => {
        if (which === 'unsolved' && progress.problems[p.id]?.lastCorrect) return false;
        if (diffs.size && (!p.difficulty || !diffs.has(p.difficulty))) return false;
        if (types.size && !types.has(p.type)) return false;
        return true;
      }),
    [data.problems, which, diffs, types, progress.problems],
  );

  if (data.problems.length === 0) return <Empty title="No practice problems in this scope">Try selecting other chapters.</Empty>;

  const start = (items: Scoped<PracticeProblem>[]) => {
    let queue = doShuffle ? shuffle(items) : items;
    if (count) queue = queue.slice(0, count);
    setSession({ queue, index: 0, results: {} });
    setFinished(false);
  };

  // ── Results ──
  if (session && finished) {
    const answered = session.queue.filter((s) => s.item.id in session.results);
    const correct = answered.filter((s) => session.results[s.item.id]).length;
    const missed = answered.filter((s) => !session.results[s.item.id]);
    const pct = answered.length ? Math.round((correct / answered.length) * 100) : 0;
    return (
      <div className="stack">
        <div className="card results">
          <div className="score-ring" style={{ ['--pct' as string]: pct }}>
            <span>{pct}%</span>
          </div>
          <h2>{correct} of {answered.length} correct</h2>
          {answered.length < session.queue.length && <p className="muted small">{session.queue.length - answered.length} skipped</p>}
          <div className="btn-row">
            {missed.length > 0 && (
              <button type="button" className="btn btn-primary" onClick={() => { setSession({ queue: missed, index: 0, results: {} }); setFinished(false); }}>
                Retry {missed.length} missed
              </button>
            )}
            <button type="button" className="btn" onClick={() => setSession(null)}>New quiz</button>
          </div>
        </div>
        <ul className="result-list">
          {session.queue.map(({ item: p }) => {
            const r = session.results[p.id];
            return (
              <li key={p.id} className="card result-row">
                <span className={`result-icon ${r === true ? 'good' : r === false ? 'bad' : ''}`}>
                  {r === undefined ? '–' : <Icon name={r ? 'check' : 'x'} size={16} />}
                </span>
                <span><Rich text={p.prompt} /></span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ── Active quiz ──
  if (session) {
    const current = session.queue[session.index];
    const isLast = session.index === session.queue.length - 1;
    const answeredCount = Object.keys(session.results).length;
    return (
      <div className="stack">
        <div className="quiz-bar">
          <span className="small muted">Question {session.index + 1} of {session.queue.length}</span>
          <button type="button" className="btn btn-small btn-ghost" onClick={() => setFinished(true)}>
            End{answeredCount ? '' : ' quiz'}
          </button>
        </div>
        <div className="progress" aria-hidden="true">
          <div style={{ width: `${((session.index + (current.item.id in session.results ? 1 : 0)) / session.queue.length) * 100}%` }} />
        </div>
        <ProblemCard
          key={`${current.item.id}-${session.index}`}
          problem={current.item}
          chapter={current.chapter}
          nextLabel={isLast ? 'See results' : 'Next'}
          onGraded={(ok) => {
            recordProblem(course.id, current.item.id, ok);
            setSession((s) => s && { ...s, results: { ...s.results, [current.item.id]: ok } });
          }}
          onNext={() => {
            if (isLast) setFinished(true);
            else setSession((s) => s && { ...s, index: s.index + 1 });
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
    );
  }

  // ── Setup ──
  const solved = data.problems.filter((p) => progress.problems[p.item.id]?.lastCorrect).length;
  const toggleIn = <T,>(set: Set<T>, v: T) => {
    const next = new Set(set);
    if (next.has(v)) next.delete(v);
    else next.add(v);
    return next;
  };
  const total = count ? Math.min(count, pool.length) : pool.length;

  return (
    <div className="card setup">
      <h1>Practice</h1>
      <p className="muted">
        {data.problems.length} problems in scope · {solved} answered correctly last time
      </p>

      <fieldset>
        <legend>Questions</legend>
        <div className="segmented">
          <button type="button" aria-pressed={which === 'all'} onClick={() => setWhich('all')}>All</button>
          <button type="button" aria-pressed={which === 'unsolved'} onClick={() => setWhich('unsolved')}>Not yet correct</button>
        </div>
      </fieldset>

      {presentDiffs.length > 1 && (
        <fieldset>
          <legend>Difficulty <span className="muted small">(none = any)</span></legend>
          <div className="chips chips-wrap">
            {presentDiffs.map((d) => (
              <button key={d} type="button" className="chip" aria-pressed={diffs.has(d)} onClick={() => setDiffs(toggleIn(diffs, d))}>{d}</button>
            ))}
          </div>
        </fieldset>
      )}

      {presentTypes.length > 1 && (
        <fieldset>
          <legend>Type <span className="muted small">(none = any)</span></legend>
          <div className="chips chips-wrap">
            {presentTypes.map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={types.has(t)} onClick={() => setTypes(toggleIn(types, t))}>{PROBLEM_TYPE_LABELS[t]}</button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>How many</legend>
        <div className="segmented">
          {COUNTS.map((n) => (
            <button key={n} type="button" aria-pressed={count === n} onClick={() => setCount(n)}>{n || 'All'}</button>
          ))}
        </div>
      </fieldset>

      <label className="switch">
        <input type="checkbox" checked={doShuffle} onChange={(e) => setDoShuffle(e.target.checked)} />
        <span>Shuffle order</span>
      </label>

      <div className="btn-row">
        <button type="button" className="btn btn-primary btn-wide" disabled={pool.length === 0} onClick={() => start(pool)}>
          {pool.length === 0 ? 'No problems match' : `Start ${total} question${total === 1 ? '' : 's'}`}
        </button>
      </div>
      {solved > 0 && (
        <button type="button" className="btn btn-ghost btn-small" onClick={() => resetProgress(course.id, 'problems', data.problems.map((p) => p.item.id))}>
          Reset practice history for this scope
        </button>
      )}
    </div>
  );
}
