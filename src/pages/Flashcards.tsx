import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useScope } from '../components/ScopeContext';
import { Empty } from '../components/Empty';
import { Icon } from '../components/Icon';
import { Rich } from '../components/RichText';
import { chapterLabel, type Scoped, type StudyCard } from '../data/scope';
import { shuffle } from '../lib/shuffle';
import { resetProgress, setCardStatus, useProgress } from '../lib/progress';
import { setCoursePref } from '../lib/prefs';

type Filter = 'all' | 'learning';
type Side = 'front' | 'back';
const SWIPE_PX = 80;

export function Flashcards() {
  const { course, data, includeTermCards } = useScope();
  const progress = useProgress(course.id);
  // Terms in scope that can become cards — the toggle only matters if there are some.
  const termCardCount = data.terms.filter((t) => t.item.flashcard !== false).length;
  const termToggle = termCardCount > 0 && (
    <label className="switch switch-small">
      <input type="checkbox" checked={includeTermCards} onChange={(e) => setCoursePref(course.id, 'termCards', e.target.checked)} />
      <span>Include terms <span className="muted">({termCardCount})</span></span>
    </label>
  );

  const [filter, setFilter] = useState<Filter>('all');
  const [firstSide, setFirstSide] = useState<Side>('front');
  const [queue, setQueue] = useState<Scoped<StudyCard>[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [history, setHistory] = useState<{ index: number; queueLen: number; id: string; prev: 'known' | 'learning' | undefined }[]>([]);

  const learningCount = data.flashcards.filter((c) => progress.cards[c.item.id] !== 'known').length;
  const knownCount = data.flashcards.length - learningCount;

  const begin = useCallback(
    (opts: { shuffled?: boolean; filter?: Filter } = {}) => {
      const f = opts.filter ?? filter;
      let cards = data.flashcards.filter((c) => f === 'all' || progress.cards[c.item.id] !== 'known');
      if (opts.shuffled) cards = shuffle(cards);
      setQueue(cards);
      setIndex(0);
      setFlipped(false);
      setHistory([]);
    },
    [data.flashcards, filter, progress.cards],
  );

  // Build the initial deck once.
  useEffect(() => {
    if (queue === null) begin();
  }, [queue, begin]);

  const card = queue?.[index];
  const done = queue !== null && index >= queue.length;

  const answer = useCallback(
    (known: boolean) => {
      if (!queue || !card) return;
      setHistory((h) => [...h, { index, queueLen: queue.length, id: card.item.id, prev: progress.cards[card.item.id] }]);
      setCardStatus(course.id, card.item.id, known ? 'known' : 'learning');
      // "Again" puts the card back at the end of this session.
      if (!known) setQueue([...queue, card]);
      setIndex((i) => i + 1);
      setFlipped(false);
    },
    [queue, card, index, course.id, progress.cards],
  );

  const undo = useCallback(() => {
    const last = history.at(-1);
    if (!last || !queue) return;
    setHistory((h) => h.slice(0, -1));
    setCardStatus(course.id, last.id, last.prev ?? null);
    setQueue(queue.slice(0, last.queueLen));
    setIndex(last.index);
    setFlipped(false);
  }, [history, queue, course.id]);

  // Keyboard: Space/Enter flip · → got it · ← again · Backspace/Z undo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, button, a')) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped((f) => !f); }
      else if (e.key === 'ArrowRight') answer(true);
      else if (e.key === 'ArrowLeft') answer(false);
      else if (e.key === 'Backspace' || e.key.toLowerCase() === 'z') undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answer, undo]);

  if (data.flashcards.length === 0) {
    return (
      <>
        {termToggle && <div className="toolbar toolbar-end">{termToggle}</div>}
        <Empty title="No flashcards in this scope">
          {termToggle && !includeTermCards ? 'Turn on “Include terms” to study the glossary as cards.' : 'Try selecting other chapters.'}
        </Empty>
      </>
    );
  }
  if (!queue) return null;

  const toolbar = (
    <div className="toolbar">
      <div className="segmented" role="group" aria-label="Which cards">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => { setFilter('all'); begin({ filter: 'all' }); }}>
          All {data.flashcards.length}
        </button>
        <button type="button" aria-pressed={filter === 'learning'} onClick={() => { setFilter('learning'); begin({ filter: 'learning' }); }}>
          Learning {learningCount}
        </button>
      </div>
      <div className="toolbar-group">
        {termToggle}
        <button type="button" className="btn btn-small btn-ghost" onClick={() => setFirstSide((s) => (s === 'front' ? 'back' : 'front'))} title="Swap which side is shown first">
          {firstSide === 'front' ? 'Term first' : 'Answer first'}
        </button>
        <button type="button" className="btn btn-small btn-ghost" onClick={() => begin({ shuffled: true })}>
          <Icon name="shuffle" size={16} /> Shuffle
        </button>
      </div>
    </div>
  );

  if (done || queue.length === 0) {
    return (
      <>
        {toolbar}
        <div className="card results">
          <h2>{queue.length === 0 ? 'Nothing left to learn here 🎉' : 'Deck complete'}</h2>
          <p className="muted">{knownCount} of {data.flashcards.length} cards known in this scope.</p>
          <div className="btn-row">
            {learningCount > 0 && (
              <button type="button" className="btn btn-primary" onClick={() => { setFilter('learning'); begin({ filter: 'learning', shuffled: true }); }}>
                Study {learningCount} still learning
              </button>
            )}
            <button type="button" className="btn" onClick={() => { setFilter('all'); begin({ filter: 'all', shuffled: true }); }}>
              Restart all
            </button>
            {history.length > 0 && <button type="button" className="btn btn-ghost" onClick={undo}><Icon name="undo" size={16} /> Undo</button>}
          </div>
          {knownCount > 0 && (
            <button type="button" className="btn btn-ghost btn-small" onClick={() => resetProgress(course.id, 'cards', data.flashcards.map((c) => c.item.id))}>
              Reset card progress for this scope
            </button>
          )}
        </div>
      </>
    );
  }

  const c = card!;
  const faces = firstSide === 'front' ? [c.item.front, c.item.back] : [c.item.back, c.item.front];
  const status = progress.cards[c.item.id];

  return (
    <>
      {toolbar}
      <div className="deck-meta small muted">
        <span>{index + 1} / {queue.length}</span>
        <span>{chapterLabel(c.chapter)}{c.item.source === 'term' ? ' · term' : ''}{status ? ` · ${status}` : ''}</span>
      </div>
      <div className="progress" aria-hidden="true"><div style={{ width: `${(index / queue.length) * 100}%` }} /></div>

      <SwipeCard key={`${c.item.id}-${index}`} flipped={flipped} onFlip={() => setFlipped((f) => !f)} onSwipe={answer} front={faces[0]} back={faces[1]} />

      <div className="card-actions">
        <button type="button" className="btn btn-ghost icon-only" onClick={undo} disabled={history.length === 0} aria-label="Undo">
          <Icon name="undo" />
        </button>
        <button type="button" className="btn btn-bad" onClick={() => answer(false)}>
          <Icon name="x" size={18} /> Again
        </button>
        <button type="button" className="btn btn-good" onClick={() => answer(true)}>
          <Icon name="check" size={18} /> Got it
        </button>
      </div>
      <p className="hint-line small muted">Tap card to flip · swipe right = got it, left = again</p>
    </>
  );
}

function SwipeCard({
  front, back, flipped, onFlip, onSwipe,
}: { front: string; back: string; flipped: boolean; onFlip: () => void; onSwipe: (known: boolean) => void }) {
  const [dx, setDx] = useState(0);
  const suppressClick = useRef(false);
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanup.current?.(), []);

  // Drag tracking lives on window so a release anywhere ends the gesture.
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button !== 0) return;
    cleanup.current?.();
    const sx = e.clientX;
    const sy = e.clientY;
    const id = e.pointerId;
    let dragging = false;
    let last = 0;
    suppressClick.current = false;

    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== id) return;
      const mx = ev.clientX - sx;
      if (!dragging && Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(ev.clientY - sy)) dragging = true;
      if (dragging) {
        last = mx;
        setDx(mx);
      }
    };
    const end = (ev: PointerEvent) => {
      if (ev.pointerId !== id) return;
      stop();
      if (!dragging) return;
      suppressClick.current = true;
      setDx(0);
      if (ev.type === 'pointerup' && Math.abs(last) > SWIPE_PX) onSwipe(last > 0);
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      cleanup.current = null;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    cleanup.current = stop;
  };

  return (
    <div
      className="flashcard-wrap"
      style={{ transform: dx ? `translateX(${dx}px) rotate(${dx / 25}deg)` : undefined, transition: dx ? 'none' : undefined }}
      data-swipe={dx > SWIPE_PX / 2 ? 'good' : dx < -SWIPE_PX / 2 ? 'bad' : undefined}
      onPointerDown={onPointerDown}
    >
      <button
        type="button"
        className={`flashcard ${flipped ? 'is-flipped' : ''}`}
        aria-label={flipped ? 'Card back. Tap to flip.' : 'Card front. Tap to flip.'}
        onClick={() => {
          if (suppressClick.current) suppressClick.current = false;
          else onFlip();
        }}
      >
        <span className="flashcard-face flashcard-front" aria-hidden={flipped}><span><Rich text={front} /></span></span>
        <span className="flashcard-face flashcard-back" aria-hidden={!flipped}><span><Rich text={back} /></span></span>
      </button>
    </div>
  );
}
