import { Metadata } from 'next';

import PageContent from '@/lib/shared/PageContent';
import { generateMetadataObject } from '@/lib/shared/metadata';
import fetchContentType from '@/lib/strapi/fetchContentType';

// Enable ISR - revalidate every hour (3600 seconds)
export const revalidate = 3600;

// Optional: set to false to return 404 for slugs not returned by generateStaticParams
export const dynamicParams = true;

// Generate static params at build time
export async function generateStaticParams() {
  try {
    const response = await fetchContentType('pages', {
      fields: ['slug'],
    });

    // Handle API response structure - could be array, object with data property, or single object
    let pagesArray: any[] = [];
    
    if (Array.isArray(response)) {
      pagesArray = response;
    } else if (response?.data) {
      pagesArray = Array.isArray(response.data) ? response.data : [response.data];
    } else if (response) {
      pagesArray = [response];
    }

    // Filter out pages without slugs and map to slug params
    return pagesArray
      .filter((page: any) => page?.slug)
      .map((page: any) => ({
        slug: page.slug,
      }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const pageData = await fetchContentType(
    'pages',
    {
      filters: {
        slug: params.slug,
      },
      populate: 'seo.metaImage',
    },
    true
  );

  const seo = pageData?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function Page(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const pageData = await fetchContentType(
    'pages',
    {
      filters: {
        slug: params.slug,
      },
    },
    true
  );

  return <PageContent pageData={pageData} />;
}
