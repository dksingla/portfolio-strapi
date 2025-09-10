import PageWrapper from "@/components/PageWrapper";
import ContactContent from "@/components/ContactContent";
import { generateMetadataObject } from "@/lib/shared/metadata";
import fetchContentTypeDeep from "@/lib/strapi/fetchContentTypeDeep";
import { Metadata } from "next";

// Enable ISR - revalidate every 60 seconds
export const revalidate = 60;

interface ContactData {
  id: number;
  documentId: string;
  title: string;
  position: string;
  content: string;
  phone: string;
  email: string;
  conatctImage: {
    id: number;
    url: string;
    alternativeText?: string;
  };
  seo?: any;
}

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchContentTypeDeep("contact");
  
  const seo = pageData?.data?.seo;
  const metadata = generateMetadataObject(seo);
  return metadata;
}

export default async function ContactPage() {
  const contactData = await fetchContentTypeDeep("contact");
  const data: ContactData = contactData?.data;

  // Transform Strapi data to component format
  const contactInfo = {
    imageUrl: data?.conatctImage?.url || "/placeholder-profile.jpg",
    title: data?.title || "Contact Us",
    position: data?.position || "Get in Touch",
    content: data?.content || "Feel free to reach out to us.",
    phone: data?.phone || "",
    email: data?.email || ""
  };

  return (
    <PageWrapper>
      <ContactContent contact={contactInfo} />
    </PageWrapper>
  );
}
