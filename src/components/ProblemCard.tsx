import { useState } from 'react';
import { PROBLEM_TYPE_LABELS, type Chapter, type PracticeProblem } from '../data/schema';
import { chapterLabel } from '../data/scope';
import { canCheck, emptyResponse, grade, type Response } from '../lib/grading';
import { ContentBlocks } from './ContentBlocks';
import { Icon } from './Icon';
import { Rich } from './RichText';

interface Props {
  problem: PracticeProblem;
  chapter: Chapter;
  /** Called once, when the problem has been graded. */
  onGraded: (correct: boolean) => void;
  onNext: () => void;
  nextLabel?: string;
}

/**
 * One practice problem: answer → check → feedback & explanation → next.
 * Remount (via `key`) to reset for a new problem.
 */
export function ProblemCard({ problem: p, chapter, onGraded, onNext, nextLabel = 'Next' }: Props) {
  const [response, setResponse] = useState<Response>(() => emptyResponse(p));
  const [checked, setChecked] = useState(false); // answer locked in / model answer revealed
  const [result, setResult] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const check = () => {
    if (!canCheck(response)) return;
    setChecked(true);
    if (p.type !== 'free-response') {
      const ok = grade(p, response) === true;
      setResult(ok);
      onGraded(ok);
    }
  };

  const selfGrade = (ok: boolean) => {
    setResponse({ type: 'free-response', text: (response as { text: string }).text, selfGrade: ok });
    setResult(ok);
    onGraded(ok);
  };

  const done = result !== null;

  return (
    <article className="card problem">
      <div className="problem-meta">
        <span className="badge">{chapterLabel(chapter)}</span>
        <span className="badge badge-soft">{PROBLEM_TYPE_LABELS[p.type]}</span>
        {p.difficulty && <span className={`badge diff-${p.difficulty}`}>{p.difficulty}</span>}
      </div>

      <h2 className="problem-prompt"><Rich text={p.prompt} /></h2>
      <ContentBlocks blocks={p.context} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (done) onNext();
          else if (!checked) check();
        }}
      >
        <Answer problem={p} response={response} setResponse={setResponse} locked={checked} />

        {p.hint && !checked && (
          showHint ? (
            <aside className="callout callout-tip"><strong className="callout-title">Hint</strong><div><Rich text={p.hint} /></div></aside>
          ) : (
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setShowHint(true)}>Show hint</button>
          )
        )}

        {checked && p.type === 'free-response' && (
          <div className="model-answer">
            <div className="example-label">Model answer</div>
            <div><Rich text={p.modelAnswer} /></div>
            {p.rubric && p.rubric.length > 0 && (
              <>
                <div className="example-label">A good answer covers</div>
                <ul>{p.rubric.map((r, i) => <li key={i}><Rich text={r} /></li>)}</ul>
              </>
            )}
            {!done && (
              <div className="self-grade">
                <span>How did you do?</span>
                <div className="btn-row">
                  <button type="button" className="btn btn-bad" onClick={() => selfGrade(false)}>Missed it</button>
                  <button type="button" className="btn btn-good" onClick={() => selfGrade(true)}>Got it</button>
                </div>
              </div>
            )}
          </div>
        )}

        {done && (
          <div className={`feedback ${result ? 'feedback-good' : 'feedback-bad'}`} role="status">
            <strong>
              <Icon name={result ? 'check' : 'x'} size={18} /> {result ? 'Correct' : 'Not quite'}
            </strong>
            {!result && p.type !== 'free-response' && <CorrectAnswer problem={p} />}
            {p.explanation && <div className="explanation"><Rich text={p.explanation} /></div>}
          </div>
        )}

        <div className="problem-actions">
          {!checked && (
            <button type="submit" className="btn btn-primary" disabled={!canCheck(response)}>
              {p.type === 'free-response' ? 'Reveal answer' : 'Check'}
            </button>
          )}
          {done && <button type="submit" className="btn btn-primary" autoFocus>{nextLabel}</button>}
        </div>
      </form>
    </article>
  );
}

function Answer({
  problem: p,
  response: r,
  setResponse,
  locked,
}: {
  problem: PracticeProblem;
  response: Response;
  setResponse: (r: Response) => void;
  locked: boolean;
}) {
  const choiceState = (chosen: boolean, correct: boolean) =>
    !locked ? '' : correct ? 'is-correct' : chosen ? 'is-wrong' : 'is-dim';

  switch (p.type) {
    case 'multiple-choice': {
      const choice = (r as Extract<Response, { type: 'multiple-choice' }>).choice;
      return (
        <fieldset className="choices" disabled={locked}>
          <legend className="sr-only">Choose one answer</legend>
          {p.choices.map((c, i) => (
            <label key={i} className={`choice ${choiceState(choice === i, p.answer === i)}`}>
              <input type="radio" name={p.id} checked={choice === i} onChange={() => setResponse({ type: p.type, choice: i })} />
              <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
              <span><Rich text={c} /></span>
            </label>
          ))}
        </fieldset>
      );
    }
    case 'multi-select': {
      const chosen = (r as Extract<Response, { type: 'multi-select' }>).choices;
      return (
        <fieldset className="choices" disabled={locked}>
          <legend className="muted small">Select all that apply</legend>
          {p.choices.map((c, i) => (
            <label key={i} className={`choice ${choiceState(chosen.includes(i), p.answers.includes(i))}`}>
              <input
                type="checkbox"
                checked={chosen.includes(i)}
                onChange={(e) =>
                  setResponse({ type: p.type, choices: e.target.checked ? [...chosen, i] : chosen.filter((x) => x !== i) })
                }
              />
              <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
              <span><Rich text={c} /></span>
            </label>
          ))}
        </fieldset>
      );
    }
    case 'true-false': {
      const value = (r as Extract<Response, { type: 'true-false' }>).value;
      return (
        <fieldset className="choices choices-row" disabled={locked}>
          <legend className="sr-only">True or false</legend>
          {[true, false].map((v) => (
            <label key={String(v)} className={`choice ${choiceState(value === v, p.answer === v)}`}>
              <input type="radio" name={p.id} checked={value === v} onChange={() => setResponse({ type: p.type, value: v })} />
              <span>{v ? 'True' : 'False'}</span>
            </label>
          ))}
        </fieldset>
      );
    }
    case 'short-answer': {
      const text = (r as Extract<Response, { type: 'short-answer' }>).text;
      return (
        <input
          className="text-input"
          type="text"
          aria-label="Your answer"
          placeholder="Type your answer"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={text}
          readOnly={locked}
          onChange={(e) => setResponse({ type: p.type, text: e.target.value })}
        />
      );
    }
    case 'free-response': {
      const fr = r as Extract<Response, { type: 'free-response' }>;
      return (
        <textarea
          className="text-input"
          rows={5}
          aria-label="Your answer"
          placeholder="Write your answer (optional), then reveal the model answer to compare."
          value={fr.text}
          readOnly={locked}
          onChange={(e) => setResponse({ ...fr, text: e.target.value })}
        />
      );
    }
  }
}

function CorrectAnswer({ problem: p }: { problem: PracticeProblem }) {
  let text: string | null = null;
  if (p.type === 'true-false') text = p.answer ? 'True' : 'False';
  else if (p.type === 'short-answer') text = p.acceptedAnswers[0];
  // Choice problems already highlight the correct option(s).
  if (!text) return null;
  return (
    <div>
      Answer: <strong><Rich text={text} /></strong>
    </div>
  );
}
