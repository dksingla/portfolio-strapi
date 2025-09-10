import PageWrapper from "@/components/PageWrapper";
import ClientContent from "@/components/ClientContent";
import { generateMetadataObject } from "@/lib/shared/metadata";
import fetchContentTypeDeep from "@/lib/strapi/fetchContentTypeDeep";
import { Metadata } from "next";

// Enable ISR - revalidate every 60 seconds
export const revalidate = 60;


interface Review {
  id: number;
  name: string;
  description: string;
}

interface ClientCategory {
  id: number;
  title: string;
  review: Review[];
}

interface ClientData {
  id: number;
  seo?: any;
  reviews: ClientCategory[];
}

interface ClientsData {
  [key: string]: Review[];
}

const fetchData = async () => {
  const clientData = await fetch (process.env.NEXT_PUBLIC_API_URL + "/api/client-review", {
    method: 'GET',
    next: { revalidate: 60 }, // Cache for 60 seconds, then revalidate
    headers: {
      'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
  })
  const data = await clientData.json();
  return data.data;
}
export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchData();
  
  const seo = pageData?.data?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function ClientPage() {
  const clientData = await fetchData();
  const data: ClientData = clientData;

  // Transform Strapi data to component format
  const clientsData: ClientsData = {};
  if (data?.reviews) {
    data.reviews.forEach((category) => {
      clientsData[category.title] = category.review;
    });
  }

  return (
    <PageWrapper>
      <ClientContent clients={clientsData} />
    </PageWrapper>
  );
}
