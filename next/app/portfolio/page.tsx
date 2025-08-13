import PageWrapper from "@/components/PageWrapper";
import PortfolioContent from "@/components/PortfolioContent";
import { generateMetadataObject } from "@/lib/shared/metadata";
import fetchContentTypeDeep from "@/lib/strapi/fetchContentTypeDeep";
import { Metadata } from "next";

// Force dynamic rendering to prevent build-time API call issues
// export const dynamic = 'force-dynamic';
// export const revalidate = 0;

// Dummy portfolio data - will be replaced with API data later
const dummyPortfolios = [
  {
    id: 1,
    slug: "e-commerce-website",
    title: "Modern E-commerce Platform",
    projectcategory: "Web Development",
    featuredImage: {
      node: {
        sourceUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop"
      }
    },
    like: 45
  },
  
];

export async function generateMetadata(): Promise<Metadata> {
  // For now, return basic metadata. Later can be enhanced with Strapi data
  const metadata = generateMetadataObject({
    metaTitle: "Portfolio - My Work & Projects",
    metaDescription: "Explore my portfolio showcasing web development, UI/UX design, and branding projects.",
    keywords: "portfolio, web development, UI/UX design, branding, projects"
  });
  return metadata;
}

const getPortfoliosData = async () => {
      try {
      // Use the portfolios endpoint to get portfolio data
      const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/port`;
      console.log('🔍 Fetching portfolios from:', apiUrl);
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
    });
    console.log('🔍 Fetching portfolios from:', response);

    if (!response.ok) {
      throw new Error(`Failed to fetch portfolios: ${response.status}`);
    }

    const data = await response.json();
    console.log('🎯 Portfolio API Response:', data);
    return data;
  } catch (error) {
    console.error('❌ Error fetching portfolios:', error);
    return null;
  }
};

export default async function PortfolioPage() {
  // Fetch portfolio data from Strapi using specific API endpoint
  let portfolioData = dummyPortfolios;
  
  try {
    const portfolioResponse = await getPortfoliosData();
    
    if (portfolioResponse && portfolioResponse.data && Array.isArray(portfolioResponse.data)) {
      console.log('✅ Successfully received portfolio data');
      
      // Transform Strapi data to match component format
      // Data comes directly from the portfolios endpoint
      portfolioData = portfolioResponse.data.map((item: any) => ({
        id: item.id,
        slug: item.slug,
        title: item.title,
        projectcategory: item.projectcategory,
        featuredImage: {
          node: {
            sourceUrl: item.image?.url 
              ? `${process.env.NEXT_PUBLIC_API_URL}${item.image.url}`
              : "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop"
          }
        },
        like: item.likes || 0 // Use likes field from schema
      }));
      
      console.log('🔄 Transformed portfolio data:', portfolioData);
    } else {
      console.warn('⚠️ Using dummy data - API response was null, invalid, or not an array');
    }
  } catch (error) {
    console.error('❌ Error in PortfolioPage:', error);
    console.warn('⚠️ Using dummy data due to error');
  }

  return (
    <PageWrapper>
      <PortfolioContent portfolios={portfolioData} />
    </PageWrapper>
  );
}
