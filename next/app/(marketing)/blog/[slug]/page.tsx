import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import React from 'react';

import { BlogLayout } from '@/components/blog-layout';
import fetchContentType from '@/lib/strapi/fetchContentType';

// Enable ISR - revalidate every hour (3600 seconds)
export const revalidate = 3600;

// Allow dynamic slugs not in the static list
export const dynamicParams = true;

// Generate static params at build time
export async function generateStaticParams() {
  try {
    const response = await fetchContentType('articles', {
      fields: ['slug'],
    });

    // Handle API response structure
    let articlesArray: any[] = [];
    
    if (Array.isArray(response)) {
      articlesArray = response;
    } else if (response?.data) {
      articlesArray = Array.isArray(response.data) ? response.data : [response.data];
    } else if (response) {
      articlesArray = [response];
    }

    // Filter out articles without slugs
    return articlesArray
      .filter((article: any) => article?.slug)
      .map((article: any) => ({
        slug: article.slug,
      }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export default async function SingleArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const article = await fetchContentType(
    'articles',
    {
      filters: {
        slug: params.slug,
      },
    },
    true
  );

  if (!article) {
    return <div>Blog not found</div>;
  }

  return (
    <BlogLayout article={article}>
      <BlocksRenderer content={article.content} />
    </BlogLayout>
  );
}
