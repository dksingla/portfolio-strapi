import { strapiImage } from './strapiImage';

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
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
    title: seo?.metaTitle || 'Default Title',
    description: seo?.metaDescription || 'Default Description',
    ogTitle: seo?.ogTitle || seo?.metaTitle || 'Default OG Title',
    ogDescription:
      seo?.ogDescription || seo?.metaDescription || 'Default OG Description',
    ogImage: seo?.metaImage ? strapiImage(seo.metaImage.url) : '',
    twitterCard: seo?.twitterCard || 'summary_large_image',
    twitterTitle:
      seo?.twitterTitle || seo?.metaTitle || 'Default Twitter Title',
    twitterDescription:
      seo?.twitterDescription ||
      seo?.metaDescription ||
      'Default Twitter Description',
    twitterImage: seo?.twitterImage || '',
  };
}
