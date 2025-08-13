import { Metadata } from 'next';

import Home from '@/components/home';
import { generateMetadataObject } from '@/lib/shared/metadata';

const BEARER_TOKEN = process.env.STRAPI_API_TOKEN;

export async function generateMetadata(): Promise<Metadata> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/home`, {
    headers: {
      'Authorization': `Bearer ${BEARER_TOKEN}`,
      'Content-Type': 'application/json',
    },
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
  });
  const pageData = await response.json();
  
  console.log("pageData123", pageData);

  return <Home pageData={pageData.data} />;
}
