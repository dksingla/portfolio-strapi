import { Metadata } from 'next';
import { GetStaticProps } from 'next';

import PageContent from '@/lib/shared/PageContent';
import { generateMetadataObject } from '@/lib/shared/metadata';
import fetchContentType from '@/lib/strapi/fetchContentType';

// Enable ISR - revalidate every hour (3600 seconds)
export const revalidate = 3600;


export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchContentType(
    'pages',
    {
      filters: {
        slug: 'homepage',
      },
      populate: 'seo.metaImage',
    },
    true
  );
  const seo = pageData?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function HomePage() {

  const pageData = await fetchContentType(
    'pages',
    {
      filters: {
        slug: 'homepage',
      },
    },
    true
  );

  return <PageContent pageData={pageData} />;
}
