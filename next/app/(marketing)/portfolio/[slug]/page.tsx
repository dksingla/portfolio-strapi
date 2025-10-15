import { Icon } from '@iconify/react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import ProjectLink from './project-link';
import PageWrapper from '@/components/page-wrapper';
import { generateMetadataObject } from '@/lib/shared/metadata';
import fetchContentType from '@/lib/strapi/fetchContentType';

// Enable ISR - revalidate every hour (3600 seconds)
export const revalidate = 3600;

// Allow dynamic slugs not in the static list
export const dynamicParams = true;

// Generate static params at build time
export async function generateStaticParams() {
  try {
    const response = await fetchContentType('portfolio-pages', {
      fields: ['slug'],
    });

    // Handle API response structure
    let portfoliosArray: any[] = [];
    
    if (Array.isArray(response)) {
      portfoliosArray = response;
    } else if (response?.data) {
      portfoliosArray = Array.isArray(response.data) ? response.data : [response.data];
    } else if (response) {
      portfoliosArray = [response];
    }

    // Filter out portfolios without slugs
    return portfoliosArray
      .filter((portfolio: any) => portfolio?.slug)
      .map((portfolio: any) => ({
        slug: portfolio.slug,
      }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Function to fetch portfolio data using fetchContentType
const getPortfolioData = async (slug: string) => {
  try {
    const data = await fetchContentType(
      'portfolio-pages',
      {
        filters: {
          slug: {
            $eq: slug,
          },
        },
        populate: {
          image: {
            fields: ['url', 'alternativeText'],
          },
          features: {
            populate: {
              image: {
                fields: ['url', 'alternativeText'],
              },
            },
          },
          keywords: {
            populate: {
              values: true,
            },
          },
        },
      },
      false
    );

    // Return the first portfolio from the data array
    return data?.data && data.data.length > 0 ? data.data[0] : null;
  } catch (error) {
    console.error('❌ Error fetching portfolio:', error);
    return null;
  }
};

interface InfoProps {
  info: {
    id: number;
    title: string;
    content: string;
    featuredImage: {
      node: {
        sourceUrl: string;
      };
    };
  };
  index: number;
}

interface ProjectDetailsProps {
  client?: string | string[];
  strategy?: string | string[];
  technology?: string | string[];
}

const ProjectDetails = ({
  client = '',
  strategy = '',
  technology = '',
}: ProjectDetailsProps) => {
  const renderList = (title: string, items: string | string[]) => {
    return (
      <div>
        <div className="w-full border-b-2 border-white mb-4"></div>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <div
          className="text-neutral-400 mb-4 text-lg font-semibold"
          dangerouslySetInnerHTML={{ __html: items }}
        ></div>
      </div>
    );
  };

  return (
    <div className="flex mt-6 gap-4">
      {renderList('Client', client)}
      {renderList('Strategy', strategy)}
      {renderList('Technology', technology)}
    </div>
  );
};

const InfoCard = ({ info, index }: InfoProps) => {
  const layoutClass = index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse';

  return (
    <div
      className={`flex flex-col ${layoutClass} border-4 border-zinc-800 rounded-lg m-4 md:p-4 p-2 justify-center gap-4`}
    >
      <div className="w-full md:w-1/2">
        <Image
          src={info.featuredImage.node.sourceUrl}
          alt={info.title}
          className="w-full h-auto object-cover"
          height={400}
          width={400}
        />
      </div>
      <div className="flex flex-col justify-center w-full md:mt-0 mt-4">
        <h2 className="text-2xl font-bold mb-4">{info.title}</h2>
        <div
          className="text-xl text-gray-600"
          dangerouslySetInnerHTML={{ __html: info.content }}
        />
      </div>
    </div>
  );
};

const PortfolioContent = ({ portfolio }: { portfolio: any }) => {
  // Transform API data to match component expectations
  const transformedPortfolio = {
    ...portfolio,
    title: portfolio.title,
    projectcategory: portfolio.projectcategory,
    // Handle content - it's already an HTML string from Strapi
    content:
      typeof portfolio.content === 'string'
        ? portfolio.content
        : Array.isArray(portfolio.content)
          ? portfolio.content
              .map((block: any) => block.children?.[0]?.text || '')
              .join('')
          : '',
    client:
      portfolio.keywords?.find((k: any) => k.title === 'client')?.values?.[0]
        ?.value || '',
    strategy:
      portfolio.keywords
        ?.find((k: any) => k.title === 'strategy')
        ?.values?.map((v: any) => v.value)
        .join('<br/>') || '',
    technology:
      portfolio.keywords
        ?.find((k: any) => k.title === 'technology')
        ?.values?.map((v: any) => v.value)
        .join('<br/>') || '',
    featuredImage: {
      node: {
        sourceUrl: portfolio.image?.url
          ? `${process.env.NEXT_PUBLIC_API_URL}${portfolio.image.url}`
          : 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      },
    },
    link: portfolio.projectUrl || '',
    infoItems: {
      nodes:
        portfolio.features?.map((feature: any, index: number) => ({
          id: feature.id,
          title: feature.title,
          // Handle feature content - it's already an HTML string from Strapi
          content:
            typeof feature.content === 'string'
              ? feature.content
              : Array.isArray(feature.content)
                ? feature.content
                    .map((block: any) => block.children?.[0]?.text || '')
                    .join('')
                : '',
          featuredImage: {
            node: {
              sourceUrl: feature.image?.url
                ? `${process.env.NEXT_PUBLIC_API_URL}${feature.image.url}`
                : 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
            },
          },
        })) || [],
    },
  };

  return (
    <div className="container mx-auto p-3">
      <p className="text-lg font-bold text-zinc-500 mb-4">
        {transformedPortfolio.projectcategory}
      </p>
      <h1 className="md:text-6xl text-4xl font-bold text-custom-text md:w-3/5">
        {transformedPortfolio.title}
      </h1>
      <p className="inline-flex items-center text-zinc-500 font-bold my-16">
        <Link href="/" className="hover:text-customRed">
          Home
        </Link>
        <Icon icon="mingcute:right-line" className="text-xl text-zinc-500" />
        <Link href="/portfolio" className="hover:text-customRed">
          Portfolio
        </Link>
        <Icon icon="mingcute:right-line" className="text-xl text-zinc-500" />
        {transformedPortfolio.title}
      </p>
      <div className="md:flex">
        <div className="md:w-1/2">
          <div
            className="text-white"
            dangerouslySetInnerHTML={{ __html: transformedPortfolio.content }}
          />
        </div>
        <div className="md:w-1/2 flex items-center justify-center">
          <ProjectDetails
            client={transformedPortfolio.client}
            strategy={transformedPortfolio.strategy}
            technology={transformedPortfolio.technology}
          />
        </div>
      </div>
      <ProjectLink link={transformedPortfolio.link} />
      {transformedPortfolio.infoItems?.nodes?.map(
        (infoItem: any, index: number) => (
          <InfoCard key={infoItem.id} info={infoItem} index={index} />
        )
      )}
    </div>
  );
};

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const portfolio = await getPortfolioData(params.slug);

  if (!portfolio) {
    return generateMetadataObject({
      metaTitle: 'Portfolio Not Found',
      metaDescription: 'The requested portfolio item could not be found.',
    });
  }

  const metadata = generateMetadataObject({
    metaTitle: `${portfolio.title} - Portfolio`,
    metaDescription: `Explore the ${portfolio.title} project - a ${portfolio.projectcategory} project showcasing modern web development techniques.`,
    keywords: `${portfolio.projectcategory}, ${portfolio.title}, web development, portfolio`,
  });
  return metadata;
}

const PortfolioDetail = async (props: {
  params: Promise<{ slug: string }>;
}) => {
  const params = await props.params;
  const portfolio = await getPortfolioData(params.slug);

  if (!portfolio) {
    return (
      <PageWrapper>
        <div className="container mx-auto p-3 text-center">
          <h1 className="text-4xl font-bold mb-4">Portfolio Not Found</h1>
          <p className="text-lg text-zinc-500 mb-8">
            The requested portfolio item could not be found.
          </p>
          <Link href="/portfolio" className="text-customRed hover:underline">
            ← Back to Portfolio
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <PortfolioContent portfolio={portfolio} />
    </PageWrapper>
  );
};

export default PortfolioDetail;
