import { Fragment, type ReactNode } from 'react';

/**
 * Renders the inline-Markdown subset used in course data:
 *   **bold**  *italic*  _italic_  `code`  [text](url)  and \n line breaks.
 * Output is plain React elements — no HTML injection is possible.
 */
const TOKEN = /`([^`]+)`|\*\*(.+?)\*\*|\*(\S(?:.*?\S)?)\*|\b_(\S(?:.*?\S)?)_\b|\[([^\]]+)\]\(([^)\s]+)\)|\n/gs;
const SAFE_URL = /^(https?:|mailto:|\/|#|\.)/i;

export function parseRichText(text: string, keyPrefix = 'r'): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    const key = `${keyPrefix}-${i++}`;
    const [whole, code, bold, star, under, linkText, href] = m;
    if (code !== undefined) out.push(<code key={key}>{code}</code>);
    else if (bold !== undefined) out.push(<strong key={key}>{parseRichText(bold, key)}</strong>);
    else if (star !== undefined || under !== undefined) out.push(<em key={key}>{parseRichText(star ?? under, key)}</em>);
    else if (linkText !== undefined) {
      if (SAFE_URL.test(href)) {
        const external = /^https?:/i.test(href);
        out.push(
          <a key={key} href={href} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
            {parseRichText(linkText, key)}
          </a>,
        );
      } else out.push(linkText);
    } else if (whole === '\n') out.push(<br key={key} />);
    last = idx + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Rich({ text }: { text: string | undefined }) {
  if (!text) return null;
  return <Fragment>{parseRichText(text)}</Fragment>;
}
