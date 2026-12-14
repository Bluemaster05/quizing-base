import type { ContentBlock } from '../data/schema';
import { Rich } from './RichText';

const CALLOUT_TITLES = { note: 'Note', tip: 'Tip', warning: 'Watch out', important: 'Important' } as const;

function assetUrl(src: string): string {
  // Relative paths resolve against /public so builds work from any base path.
  return /^(https?:|data:|\/)/i.test(src) ? src : import.meta.env.BASE_URL + src;
}

export function ContentBlocks({ blocks }: { blocks: readonly ContentBlock[] | undefined }) {
  if (!blocks?.length) return null;
  return (
    <div className="blocks">
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}

function Block({ block: b }: { block: ContentBlock }) {
  switch (b.type) {
    case 'paragraph':
      return <p><Rich text={b.text} /></p>;
    case 'heading':
      return <h4 className="block-heading">{b.text}</h4>;
    case 'list': {
      const items = b.items.map((it, i) => <li key={i}><Rich text={it} /></li>);
      return b.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case 'callout':
      return (
        <aside className={`callout callout-${b.variant}`}>
          <strong className="callout-title">{b.title ?? CALLOUT_TITLES[b.variant]}</strong>
          <div><Rich text={b.text} /></div>
        </aside>
      );
    case 'code':
      return (
        <figure className="code-block">
          {b.language && <span className="code-lang">{b.language}</span>}
          <pre tabIndex={0}><code>{b.code}</code></pre>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'table':
      return (
        <figure className="table-block">
          <div className="table-scroll" tabIndex={0}>
            <table>
              <thead>
                <tr>{b.headers.map((h, i) => <th key={i} scope="col"><Rich text={h} /></th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} /></td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'image':
      return (
        <figure className="image-block">
          <img src={assetUrl(b.src)} alt={b.alt} loading="lazy" />
          {b.caption && <figcaption><Rich text={b.caption} /></figcaption>}
        </figure>
      );
    case 'example':
      return (
        <div className="example-block">
          <div className="example-label">{b.title ?? 'Example'}</div>
          <p><Rich text={b.problem} /></p>
          <details>
            <summary>Show solution</summary>
            <div className="example-solution"><Rich text={b.solution} /></div>
          </details>
        </div>
      );
  }
}
