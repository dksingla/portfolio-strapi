import Card from "@/components/Templates/resumeCard/card";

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

interface ExperienceProps {
  educationData: Education[];
  experienceData: Experience[];
}

const Experience = ({ educationData, experienceData }: ExperienceProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
      <div className="mb:px-0 px-2">
        <p className="text-customRed text-sm font-light mb-3">2007-2010</p>
        <h3 className="text-4xl font-bold text-customText mb-10">Education Quality</h3>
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
        <p className="text-customRed text-sm font-light mb-3">2007-2010</p>
        <h3 className="text-4xl font-bold text-customText mb-10">Job Experience</h3>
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

export default Experience;
