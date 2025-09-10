import PageWrapper from "@/components/PageWrapper";
import ResumeContent from "@/components/ResumeContent";
import { generateMetadataObject } from "@/lib/shared/metadata";
import fetchContentType from "@/lib/strapi/fetchContentType";
import fetchContentTypeDeep from "@/lib/strapi/fetchContentTypeDeep";
import { Metadata } from "next";

// Enable ISR - revalidate every 60 seconds
export const revalidate = 60;

interface Education {
  id: number;
  title: string;
  college: string;
  rating: string;
  description: string;
}

interface Experience {
  id: number;
  title: string;
  college: string;
  rating: string;
  description: string;
}

interface Skill {
  id: number;
  name: string;
  percent: number;
}

interface ResumeData {
  id: number;
  seo: any;
  education: Education[];
  experience: Experience[];
  [key: string]: any; // For dynamic skill categories like devlopment, design, etc.
}
const fetchData = async () => {
  const resumeData = await fetch (process.env.NEXT_PUBLIC_API_URL + "/api/resume", {
    method: 'GET',
    next: { revalidate: 60 }, // Cache for 60 seconds, then revalidate
    headers: {
      'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
  })
  const data = await resumeData.json();
  return data.data;
}


export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchData()
  
    const seo = pageData?.data?.seo;
    const metadata = generateMetadataObject(seo);
    return metadata;
  }

export default async function Resume() {
  const resumeData = await fetchData();
  const data: ResumeData = resumeData;

  // Extract all skills data (everything except education, experience, id, seo)
  const skillsData: { [key: string]: Skill[] } = {};
  if (data) {
    Object.keys(data).forEach(key => {
      if (!['id', 'seo', 'education', 'experience'].includes(key) && Array.isArray(data[key])) {
        skillsData[key] = data[key];
      }
    });
  }

  return (
    <PageWrapper>
      <ResumeContent 
        educationData={data?.education || []}
        experienceData={data?.experience || []}
        skillsData={skillsData}
      />
    </PageWrapper>
  );
}
