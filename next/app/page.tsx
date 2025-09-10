import { Metadata } from 'next';

import Home from '@/components/home';
import { generateMetadataObject } from '@/lib/shared/metadata';

const BEARER_TOKEN = process.env.STRAPI_API_TOKEN;

// Enable ISR - revalidate every 60 seconds
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/home`, {
    headers: {
      'Authorization': `Bearer ${BEARER_TOKEN}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 }, // Cache for 60 seconds
  });
  const pageData = await response.json();

  const seo = pageData?.data?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function HomePage() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/home`, {
    headers: {
      'Authorization': `Bearer ${BEARER_TOKEN}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 }, // Cache for 60 seconds, then revalidate
  });
  const pageData = await response.json();
  

  return <Home pageData={pageData.data} />;
}
