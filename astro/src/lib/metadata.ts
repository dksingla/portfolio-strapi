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

export function generateMetadataObject(seo: SEOData | undefined) {
  return {
    title: seo?.metaTitle || 'Deepak Kumar | SaaS Architect',
    description:
      seo?.metaDescription ||
      'SaaS architect helping startups design, build, and scale production-ready platforms.',
    keywords: seo?.keywords,
    metaRobots: seo?.metaRobots,
    structuredData: seo?.structuredData,
    metaViewport: seo?.metaViewport,
    canonicalURL: seo?.canonicalURL,
    ogTitle: seo?.ogTitle || seo?.metaTitle || 'Deepak Kumar | SaaS Architect',
    ogDescription:
      seo?.ogDescription ||
      seo?.metaDescription ||
      'SaaS architect helping startups design, build, and scale production-ready platforms.',
    ogImage: seo?.metaImage ? strapiImage(seo.metaImage.url) : '',
    twitterCard: seo?.twitterCard || 'summary_large_image',
    twitterTitle:
      seo?.twitterTitle || seo?.metaTitle || 'Deepak Kumar | SaaS Architect',
    twitterDescription:
      seo?.twitterDescription ||
      seo?.metaDescription ||
      'SaaS architect helping startups design, build, and scale production-ready platforms.',
    twitterImage: seo?.twitterImage || '',
  };
}
