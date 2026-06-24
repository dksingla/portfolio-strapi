const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const sanitizeHref = (value: string | undefined): string => {
  if (!value) return '#';

  const trimmed = value.trim();
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    /^https?:\/\//i.test(trimmed) ||
    /^mailto:/i.test(trimmed) ||
    /^tel:/i.test(trimmed)
  ) {
    return escapeHtml(trimmed);
  }

  return '#';
};

const normalizeHeadingLevel = (value: unknown): number => {
  const level = Number(value);
  return Number.isInteger(level) && level >= 1 && level <= 6 ? level : 2;
};

const hasHtmlTag = (value: string): boolean => /<\/?[a-z][\s\S]*>/i.test(value);

const sanitizeHtmlString = (value: string): string => {
  const allowedTags = new Set([
    'a',
    'blockquote',
    'br',
    'code',
    'del',
    'em',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'i',
    'li',
    'ol',
    'p',
    'pre',
    'strong',
    'u',
    'ul',
  ]);

  return value
    .split(/(<[^>]+>)/g)
    .map((part) => {
      if (!part.startsWith('<')) return escapeHtml(part);

      const tagMatch = part.match(/^<\/?\s*([a-z0-9-]+)/i);
      const tagName = tagMatch?.[1]?.toLowerCase();
      if (!tagName || !allowedTags.has(tagName)) return '';

      const isClosingTag = /^<\//.test(part);
      if (isClosingTag) return `</${tagName}>`;

      if (tagName === 'br') return '<br>';

      if (tagName === 'a') {
        const hrefMatch = part.match(/\shref\s*=\s*(["'])(.*?)\1/i);
        return `<a href="${sanitizeHref(hrefMatch?.[2])}" target="_blank" rel="noopener noreferrer">`;
      }

      return `<${tagName}>`;
    })
    .join('');
};

const sanitizeRichTextString = (value: string): string =>
  hasHtmlTag(value) ? sanitizeHtmlString(value) : escapeHtml(value);

/**
 * Converts Strapi rich text blocks to sanitized HTML.
 */
export function richTextToHtml(richText: any): string {
  if (!richText) return '';

  if (typeof richText === 'string') {
    return sanitizeRichTextString(richText);
  }

  // If it's an array (Strapi rich text blocks)
  if (Array.isArray(richText)) {
    return richText
      .map((block: any) => {
        if (!block || !block.type) return '';

        // Process children (inline text with formatting)
        const processChildren = (children: any[]): string => {
          if (!children) return '';
          return children
            .map((child: any) => {
              if (child.type === 'text') {
                let text = sanitizeRichTextString(child.text || '');
                if (child.bold) text = `<strong>${text}</strong>`;
                if (child.italic) text = `<em>${text}</em>`;
                if (child.underline) text = `<u>${text}</u>`;
                if (child.strikethrough) text = `<del>${text}</del>`;
                return text;
              } else if (child.type === 'link') {
                const linkText = processChildren(child.children || []);
                return `<a href="${sanitizeHref(child.url)}" target="_blank" rel="noopener noreferrer">${linkText}</a>`;
              } else if (child.bold || child.italic) {
                let text = sanitizeRichTextString(child.text || '');
                if (child.bold) text = `<strong>${text}</strong>`;
                if (child.italic) text = `<em>${text}</em>`;
                return text;
              }
              return sanitizeRichTextString(child.text || '');
            })
            .join('');
        };

        // Process different block types
        switch (block.type) {
          case 'paragraph':
            const content = processChildren(block.children || []);
            const trimmedContent = content.trim().toLowerCase();
            if (trimmedContent === '<p>' || trimmedContent === '</p>') return '';
            if (trimmedContent.startsWith('<p>')) return content;
            return content ? `<p>${content}</p>` : '';
          case 'heading':
            const level = normalizeHeadingLevel(block.level);
            const headingContent = processChildren(block.children || []);
            return `<h${level}>${headingContent}</h${level}>`;
          case 'list':
            const listTag = block.format === 'ordered' ? 'ol' : 'ul';
            const listItems = (block.children || [])
              .map((item: any) => {
                const itemContent = processChildren(item.children || []);
                return `<li>${itemContent}</li>`;
              })
              .join('');
            return `<${listTag}>${listItems}</${listTag}>`;
          case 'quote':
            const quoteContent = processChildren(block.children || []);
            return `<blockquote>${quoteContent}</blockquote>`;
          case 'code':
            const codeContent = processChildren(block.children || []);
            return `<pre><code>${codeContent}</code></pre>`;
          default:
            return '';
        }
      })
      .join('');
  }

  return '';
}
