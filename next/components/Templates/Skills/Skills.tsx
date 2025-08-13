interface Skill {
  id: number;
  name: string;
  percent: number;
}

interface SkillSliderProps {
  skillsData: { [key: string]: Skill[] };
}

const SkillSlider = ({ skillsData }: SkillSliderProps) => {
  // Function to format category name to title case with "Skills"
  const formatCategoryTitle = (key: string): string => {
    return key.charAt(0).toUpperCase() + key.slice(1) + ' Skills';
  };

  const skillCategories = Object.keys(skillsData);

  return (
    <div className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category) => (
          <div key={category} className="w-full px-4">
            <h3 className="text-red-500 text-base mb-2 tracking-wide">Features</h3>
            <h2 className="text-white text-3xl mb-6">{formatCategoryTitle(category)}</h2>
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

export default SkillSlider;
