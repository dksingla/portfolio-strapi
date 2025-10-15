import { IconClipboardText } from '@tabler/icons-react';
import { type Metadata } from 'next';

import { BlogCard } from '@/components/blog-card';
import { BlogPostRows } from '@/components/blog-post-rows';
import { Container } from '@/components/container';
import { AmbientColor } from '@/components/decorations/ambient-color';
import { Heading } from '@/components/elements/heading';
import { Subheading } from '@/components/elements/subheading';
import { FeatureIconContainer } from '@/components/feature-icon-container';
import { generateMetadataObject } from '@/lib/shared/metadata';
import fetchContentType from '@/lib/strapi/fetchContentType';
import { Article } from '@/types/types';

// Enable ISR - revalidate every hour (3600 seconds)
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchContentType(
    'blog-page',
    {
      populate: 'seo.metaImage',
    },
    true
  );

  const seo = pageData?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function Blog() {
  // Combine both API calls to reduce loading time
  const [blogPage, articles] = await Promise.all([
    fetchContentType('blog-page', {}, true),
    fetchContentType('articles', {}, false)
  ]);

  return (
    <div className="relative overflow-hidden py-20 md:py-0">
      <AmbientColor />
      <Container className="flex flex-col items-center justify-between pb-20">
        <div className="relative z-20 py-10 md:pt-40">
          <FeatureIconContainer className="flex justify-center items-center overflow-hidden">
            <IconClipboardText className="h-6 w-6 text-white" />
          </FeatureIconContainer>
          <Heading as="h1" className="mt-4">
            {blogPage.heading}
          </Heading>
          <Subheading className="max-w-3xl mx-auto">
            {blogPage.sub_heading}
          </Subheading>
        </div>

        {articles.data.slice(0, 1).map((article: Article) => (
          <BlogCard article={article} key={article.title} />
        ))}

        <BlogPostRows articles={articles.data} />
      </Container>
    </div>
  );
}
