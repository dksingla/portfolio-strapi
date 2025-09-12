import Link from 'next/link';
import React from 'react';
import { strapiImage } from '@/lib/strapi/strapiImage';

interface SocialItem {
  id: number;
  image: {
    url: string;
    alternativeText?: string;
  };
  link: Array<{
    id: number;
    text: string;
    URL: string;
    target: string;
  }>;
}

interface SkillItem {
  id: number;
  documentId: string;
  name: string;
  alternativeText?: string;
  url: string;
  width: number;
  height: number;
  hash: string;
  ext: string;
  mime: string;
}

interface HomeHeroSectionProps {
  id?: number;
  topHeading?: string;
  description?: string;
  role?: string;
  skills?: SkillItem[];
  social?: SocialItem[];
  name?: string;
  profileUrl?: {
    url: string;
    alternativeText?: string;
  };
  locale?: string;
  __component?: string;
}

export const HomeHeroSection: React.FC<HomeHeroSectionProps> = ({ 
  topHeading = "Welcome to my world",
  description = "",
  role = "Developer", 
  skills = [], 
  social = [],
  profileUrl,
  name
}) => {
  return (
    <div className="h-screen overflow-hidden relative flex flex-col items-center justify-center">
      <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row item-center justify-between space-y-8 md:space-y-0">
        <div className="lg:w-1/2 space-y-6">
          <h3 className="uppercase tracking-wide text-lg font-semibold font-mono">{topHeading}</h3>
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white">
            Hi, I&apos;m <span className="text-red-600">{name} </span> <span className="text-white">- {role}.</span>
          </h1>
          {/* <h1 className="text-3xl font-bold md:text-5xl text-white"></h1> */}
          <p className="text-base" dangerouslySetInnerHTML={{ __html: description }} />
          <div className="lg:flex justify-between">
            <div className="flex flex-col pt-6">
              <h5 className="mb-5">Find Me On</h5>
              <div className="flex space-x-3">
                {social.map((socialItem, index) => (
                  <div key={socialItem.id || index} className="w-16 h-16 rounded-md bg-customBg shadow-md shadow-slate-700 flex justify-center items-center">
                    <Link 
                      href={socialItem.link[0]?.URL || '#'} 
                      target={socialItem.link[0]?.target || '_blank'} 
                      rel="noopener noreferrer"
                      className="flex justify-center items-center w-full h-full"
                    >
                      <img 
                        src={strapiImage(socialItem.image.url)} 
                        alt={socialItem.image.alternativeText || socialItem.link[0]?.text || 'Social icon'}
                        className="w-16 h-16"
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col pt-6">
              <h5 className="mb-5">Best Skills On</h5>
              <div className="flex space-x-3">
                {skills.map((skillItem, index) => (
                  <div key={skillItem.id || index} className="w-16 h-16 rounded-md bg-customBg text-customText shadow-md shadow-slate-700 flex justify-center items-center">
                    <img 
                      src={strapiImage(skillItem.url)} 
                      alt={skillItem.alternativeText || skillItem.name || 'Skill icon'}
                      className="w-14 h-14"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 md:pb-4 pb-6 pt-80 md:pt-0">
          <div className="flex justify-center lg:justify-end">
            <img src={strapiImage(profileUrl?.url || '/placeholder-profile.jpg')} alt="profile image" width={380} className="rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeHeroSection;
