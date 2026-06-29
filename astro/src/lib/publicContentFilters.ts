const blockedArticleTerms = [
  '(draft)',
  'launchpad',
  'orbitexpress',
  'go orbital',
];

const blockedArticleSlugs = [
  '5-reasons-why-your-content-needs-to-go-orbital',
  'case-study-how-astro-content-launched-their-marketing-to-new-heights',
  'not-a-guide-to-integrating-strapi-with-next-js',
];

export function isPublicArticle(article: any): boolean {
  const title = String(article?.title || '').toLowerCase();
  const description = String(article?.description || '').toLowerCase();
  const slug = String(article?.slug || '').toLowerCase();
  const content = `${title} ${description} ${slug}`;

  return (
    Boolean(article?.slug) &&
    !blockedArticleSlugs.includes(slug) &&
    !blockedArticleTerms.some((term) => content.includes(term))
  );
}
