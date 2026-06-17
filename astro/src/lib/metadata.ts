import { strapiImage } from './strapiImage';

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  metaRobots?: string;
  structuredData?: Record<string, unknown>;
  metaViewport?: string;
  canonicalURL?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterCard?: string;
  metaImage?: {
    url: string;
  };
  twitterImage?: string;
}

const placeholderPatterns = [
  /launchpad/i,
  /ask chatgpt/i,
  /resume page highlights/i,
  /content delivery/i,
];

function hasPlaceholderSeo(seo: SEOData | undefined) {
  const content = `${seo?.metaTitle || ''} ${seo?.metaDescription || ''}`;
  return placeholderPatterns.some((pattern) => pattern.test(content));
}

function resolveSeo(seo: SEOData | undefined, fallback?: SEOData) {
  if (!fallback) return seo;
  if (!seo || hasPlaceholderSeo(seo)) {
    return {
      ...seo,
      ...fallback,
      metaImage: seo?.metaImage || fallback.metaImage,
    };
  }
  return seo;
}

export function generateMetadataObject(
  seo: SEOData | undefined,
  fallback?: SEOData
) {
  const resolvedSeo = resolveSeo(seo, fallback);

  return {
    title: resolvedSeo?.metaTitle || 'Deepak Kumar | SaaS Architect',
    description:
      resolvedSeo?.metaDescription ||
      'SaaS architect helping startups design, build, and scale production-ready platforms.',
    keywords: resolvedSeo?.keywords,
    metaRobots: resolvedSeo?.metaRobots,
    structuredData: resolvedSeo?.structuredData,
    metaViewport: resolvedSeo?.metaViewport,
    canonicalURL: resolvedSeo?.canonicalURL,
    ogTitle:
      resolvedSeo?.ogTitle ||
      resolvedSeo?.metaTitle ||
      'Deepak Kumar | SaaS Architect',
    ogDescription:
      resolvedSeo?.ogDescription ||
      resolvedSeo?.metaDescription ||
      'SaaS architect helping startups design, build, and scale production-ready platforms.',
    ogImage: resolvedSeo?.metaImage ? strapiImage(resolvedSeo.metaImage.url) : '',
    twitterCard: resolvedSeo?.twitterCard || 'summary_large_image',
    twitterTitle:
      resolvedSeo?.twitterTitle ||
      resolvedSeo?.metaTitle ||
      'Deepak Kumar | SaaS Architect',
    twitterDescription:
      resolvedSeo?.twitterDescription ||
      resolvedSeo?.metaDescription ||
      'SaaS architect helping startups design, build, and scale production-ready platforms.',
    twitterImage: resolvedSeo?.twitterImage || '',
  };
}
