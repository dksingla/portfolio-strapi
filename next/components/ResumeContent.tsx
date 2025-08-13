'use client';
import { useState } from "react";
import Experience from "@/components/Templates/Experience/Experience";
import SkillSlider from "@/components/Templates/Skills/Skills";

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

interface ResumeContentProps {
  educationData: Education[];
  experienceData: ExperienceItem[];
  skillsData: { [key: string]: Skill[] };
}

const ResumeContent: React.FC<ResumeContentProps> = ({ educationData, experienceData, skillsData }) => {
  const [active, setActive] = useState("experience");

  return (
    <div className="h-screen overflow-hidden relative flex flex-col">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-customRed uppercase text-sm font-light text-center">7+ Years of Experience</p>
          <h1 className="text-5xl font-extrabold text-customText my-5">My Resume</h1>
        </div>
        <div className="md:flex md:justify-center mb-16 md:gap-2">
          <button
            className={`w-80 py-5 mx-2 bg-customBg text-lg font-semibold shadow-lg rounded-xl ${active === 'experience' ? "shadow-zinc-600 text-customRed" : "text-customText"}`}
            onClick={() => setActive("experience")}
          >
            Experience
          </button>
          <button
            className={`w-80 py-5 mx-2 bg-customBg text-lg font-semibold shadow-lg rounded-xl ${active === 'skills' ? "shadow-zinc-600 text-customRed" : "text-customText"}`}
            onClick={() => setActive("skills")}
          >
            Professional Skills
          </button>
        </div>

        {active === "experience" && (
          <Experience educationData={educationData} experienceData={experienceData} />
        )}
        {active === "skills" && <SkillSlider skillsData={skillsData} />} 
      </div>
    </div>
  );
};

export default ResumeContent;
