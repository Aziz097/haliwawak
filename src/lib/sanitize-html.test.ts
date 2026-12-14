import { describe, expect, it } from 'vitest';
import { sanitizeArticleHtml } from './sanitize-html';

describe('sanitizeArticleHtml', () => {
  it('removes script tags, event handlers, and dangerous URL schemes', () => {
    const dirty =
      '<p>Halo</p><script>alert(1)</script><img src="/uploads/kupu.webp" onerror="alert(1)" alt="Kupu"><a href="javascript:alert(1)">Klik</a><iframe src="https://evil.example"></iframe>';
    const clean = sanitizeArticleHtml(dirty);

    expect(clean).toContain('<p>Halo</p>');
    expect(clean).toContain('<img src="/uploads/kupu.webp" alt="Kupu" />');
    expect(clean).not.toContain('<script');
    expect(clean).not.toContain('onerror');
    expect(clean).not.toContain('javascript:');
    expect(clean).not.toContain('<iframe');
  });

  it('preserves standard Tiptap article markup and enforces safe _blank rel', () => {
    const html =
      '<h2>Judul</h2><blockquote><p>Kutipan <strong>penting</strong></p></blockquote><ul><li>Satu</li></ul><a href="https://haliwawakpugung.com" target="_blank">Tautan</a>';
    const clean = sanitizeArticleHtml(html);

    expect(clean).toContain('<h2>Judul</h2>');
    expect(clean).toContain('<strong>penting</strong>');
    expect(clean).toContain('<ul><li>Satu</li></ul>');
    expect(clean).toContain('rel="noopener noreferrer"');
  });
});
