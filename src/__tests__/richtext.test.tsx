import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Rich } from '../components/RichText';

const html = (text: string) => renderToStaticMarkup(<Rich text={text} />);

describe('Rich', () => {
  it('renders inline markdown', () => {
    expect(html('**b** *i* _u_ `c`')).toBe('<strong>b</strong> <em>i</em> <em>u</em> <code>c</code>');
    expect(html('a\nb')).toBe('a<br/>b');
  });
  it('leaves snake_case alone and escapes HTML', () => {
    expect(html('snake_case_word')).toBe('snake_case_word');
    expect(html('<script>x</script>')).toBe('&lt;script&gt;x&lt;/script&gt;');
  });
  it('only links safe URLs', () => {
    expect(html('[x](https://e.com)')).toContain('href="https://e.com"');
    expect(html('[x](javascript:alert(1))')).not.toContain('href');
  });
});
