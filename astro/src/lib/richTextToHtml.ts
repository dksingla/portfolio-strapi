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

/**
 * Converts Strapi rich text blocks to sanitized HTML.
 */
export function richTextToHtml(richText: any): string {
  if (!richText) return '';

  if (typeof richText === 'string') return escapeHtml(richText);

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
                let text = escapeHtml(child.text || '');
                if (child.bold) text = `<strong>${text}</strong>`;
                if (child.italic) text = `<em>${text}</em>`;
                if (child.underline) text = `<u>${text}</u>`;
                if (child.strikethrough) text = `<del>${text}</del>`;
                return text;
              } else if (child.type === 'link') {
                const linkText = processChildren(child.children || []);
                return `<a href="${sanitizeHref(child.url)}" target="_blank" rel="noopener noreferrer">${linkText}</a>`;
              } else if (child.bold || child.italic) {
                let text = escapeHtml(child.text || '');
                if (child.bold) text = `<strong>${text}</strong>`;
                if (child.italic) text = `<em>${text}</em>`;
                return text;
              }
              return escapeHtml(child.text || '');
            })
            .join('');
        };

        // Process different block types
        switch (block.type) {
          case 'paragraph':
            const content = processChildren(block.children || []);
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
