'use client';

import { useState } from 'react';

import PageWrapper from '@/components/page-wrapper';

interface Education {
  id: number;
  title: string;
  college: string;
  rating: string;
  description: string;
}

interface ExperienceItem {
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

interface ResumeProps {
  top_heading?: string;
  main_heading?: string;
  experience?: {
    education: {
      time: string;
      heading: string;
      card: Array<{
        id: number;
        title: string;
        subTitle: string;
        content: string;
        rating: string;
      }>;
    };
    experience: {
      time: string;
      heading: string;
      card: Array<{
        id: number;
        title: string;
        subTitle: string;
        content: string;
        rating: string;
      }>;
    };
    skills: {
      skill: Array<{
        id: number;
        title: string;
        skillInfo: Array<{
          id: number;
          name: string;
          percentage: string;
        }>;
      }>;
    };
  };
}

// Card Component
const Card = ({
  title,
  description,
  rating,
  subtitle,
}: {
  title: string;
  description: string;
  rating: number;
  subtitle: string;
}) => {
  return (
    <div className="bg-customBg p-6 rounded-lg shadow-lg border border-gray-800">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h4 className="text-xl font-semibold text-white mb-2">{title}</h4>
          <p className="text-customRed text-sm font-medium">{subtitle}</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-customRed">{rating}</span>
          <span className="text-2xl font-bold text-customRed">/5</span>
        </div>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

// Experience Component
const Experience = ({
  educationData,
  experienceData,
  educationTop,
  experienceTop,
}: {
  educationData: Education[];
  experienceData: ExperienceItem[];
  educationTop: { time: string; heading: string };
  experienceTop: { time: string; heading: string };
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
      <div className="mb:px-0 px-2">
        <p className="text-customRed text-sm font-light mb-3">
          {educationTop.time}
        </p>
        <h3 className="text-4xl font-bold text-customText mb-10">
          {educationTop.heading}
        </h3>
        <div className="space-y-8 md:ml-6 mx-3">
          {educationData.map((edu) => (
            <Card
              key={edu.id}
              title={edu.title}
              description={edu.description}
              rating={parseFloat(edu.rating)}
              subtitle={edu.college}
            />
          ))}
        </div>
      </div>
      <div className="mb:px-0 px-2">
        <p className="text-customRed text-sm font-light mb-3">
          {experienceTop.time}
        </p>
        <h3 className="text-4xl font-bold text-customText mb-10">
          {experienceTop.heading}
        </h3>
        <div className="space-y-8 md:ml-6 mx-3">
          {experienceData.map((exp) => (
            <Card
              key={exp.id}
              title={exp.title}
              description={exp.description}
              rating={parseFloat(exp.rating)}
              subtitle={exp.college}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Skills Component
const SkillSlider = ({
  skillsData,
}: {
  skillsData: { [key: string]: Skill[] };
}) => {
  const formatCategoryTitle = (key: string): string => {
    return key.charAt(0).toUpperCase() + key.slice(1) + ' Skills';
  };

  const skillCategories = Object.keys(skillsData);

  return (
    <div className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category) => (
          <div key={category} className="w-full px-4">
            <h3 className="text-red-500 text-base mb-2 tracking-wide">
              Features
            </h3>
            <h2 className="text-white text-3xl mb-6">
              {formatCategoryTitle(category)}
            </h2>
            {skillsData[category].map((skill) => (
              <div key={skill.id} className="mb-6">
                <div className="flex justify-between mb-2">
                  <p className="text-gray-400 mb-1 capitalize">{skill.name}</p>
                  <span className="text-white text-sm">{skill.percent}%</span>
                </div>
                <div className="bg-gray-800 h-2 rounded-xl ml-1">
                  <div
                    className="bg-gradient-to-r from-pink-500 to-red-600 h-2 rounded-xl"
                    style={{ width: `${skill.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Resume Component
const Resume: React.FC<ResumeProps> = ({
  top_heading,
  main_heading,
  experience,
}) => {
  const [active, setActive] = useState('experience');

  // Transform data to match component interfaces
  const educationData: Education[] =
    experience?.education?.card?.map((item) => ({
      id: item.id,
      title: item.title,
      college: item.subTitle,
      rating: item.rating,
      description: item.content,
    })) || [];

  const experienceTop: { time: string; heading: string } = {
    time: experience?.experience?.time || '',
    heading: experience?.experience?.heading || '',
  };
  const educationTop: { time: string; heading: string } = {
    time: experience?.education?.time || '',
    heading: experience?.education?.heading || '',
  };

  const experienceData: ExperienceItem[] =
    experience?.experience?.card?.map((item) => ({
      id: item.id,
      title: item.title,
      college: item.subTitle,
      rating: item.rating,
      description: item.content,
    })) || [];

  const skillsData: { [key: string]: Skill[] } = {};
  experience?.skills?.skill?.forEach((skillGroup) => {
    const categoryName = skillGroup.title.toLowerCase().replace(' skills', '');
    skillsData[categoryName] = skillGroup.skillInfo.map((skill) => ({
      id: skill.id,
      name: skill.name,
      percent: parseInt(skill.percentage),
    }));
  });

  return (
    <div className="h-screen bg-customBg overflow-hidden relative flex flex-col">
      <div className="container mx-auto py-40">
        <div className="text-center mb-12">
          <p className="text-customRed uppercase text-sm font-light text-center">
            {top_heading}
          </p>
          <h1 className="text-5xl font-extrabold text-customText my-5">
            {main_heading}
          </h1>
        </div>

        <div className="md:flex md:justify-center mb-16 md:gap-2">
          <button
            className={`w-80 py-5 mx-2 bg-customBg text-lg font-semibold shadow-lg rounded-xl ${
              active === 'experience'
                ? 'shadow-zinc-600 text-customRed'
                : 'text-customText'
            }`}
            onClick={() => setActive('experience')}
          >
            Experience
          </button>
          <button
            className={`w-80 py-5 mx-2 bg-customBg text-lg font-semibold shadow-lg rounded-xl ${
              active === 'skills'
                ? 'shadow-zinc-600 text-customRed'
                : 'text-customText'
            }`}
            onClick={() => setActive('skills')}
          >
            Professional Skills
          </button>
        </div>

        {active === 'experience' && (
          <Experience
            educationData={educationData}
            experienceData={experienceData}
            educationTop={educationTop}
            experienceTop={experienceTop}
          />
        )}
        {active === 'skills' && <SkillSlider skillsData={skillsData} />}
      </div>
    </div>
  );
};

export { Resume };
export default Resume;
