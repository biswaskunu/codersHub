import { describe, expect, it } from 'vitest';
import { highlightCode } from './highlight';

describe('highlightCode', () => {
  it('wraps tokens for a known language', () => {
    expect(highlightCode('const a = 1;', 'JavaScript')).toContain('hljs-keyword');
  });

  it('maps HTML to the xml grammar and escapes markup', () => {
    const html = highlightCode('<h1>Hi</h1>', 'HTML');
    expect(html).toContain('hljs-tag');
    expect(html).not.toContain('<h1>');
  });

  it('escapes the source for unknown languages', () => {
    expect(highlightCode('<b>&</b>', 'Cobol')).toBe('&lt;b&gt;&amp;&lt;/b&gt;');
  });
});
