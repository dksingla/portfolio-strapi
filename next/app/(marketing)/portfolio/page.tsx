import { Metadata } from 'next';

import PortfolioContent from './portfolio-content';
import { generateMetadataObject } from '@/lib/shared/metadata';
import fetchContentType from '@/lib/strapi/fetchContentType';

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchContentType(
    'portfolio',
    {
      populate: 'seo.metaImage',
    },
    true
  );

  const seo = pageData?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function PortfolioPage() {
  const portfolios = await fetchContentType(
    'portfolio-pages',
    {
      fields: ['title', 'slug', 'likes', 'projectcategory'],
      populate: {
        image: {
          fields: ['url', 'alternativeText'],
        },
      },
    },
    false
  );

  return <PortfolioContent portfolios={portfolios?.data || []} />;
}
