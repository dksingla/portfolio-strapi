import React from 'react';

interface FeatureData {
  id: number;
  title?: string;
  titile?: string; // Handle the typo in Strapi
  content: string;
  icon: string; // SVG code as string
}

interface FeaturesProps {
  features?: FeatureData[];
  [key: string]: any; // Allow other props from Strapi
}

const Features: React.FC<FeaturesProps> = ({ features, ...props }) => {
  // Handle different possible data structures from Strapi
  const featuresArray = props.Features || [];
  if (!featuresArray || featuresArray.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuresArray.map((feature: FeatureData) => (
          <div
            key={feature.id}
            className="py-12 px-8 border-neutral-800 border-y-4 rounded-2xl shadow-2xl bg-customBg hover:bg-neutral-900 transition duration-300 group"
          >
            <div className="flex flex-col space-y-4">
              <div
                className="w-full h-full object-cover"
                dangerouslySetInnerHTML={{
                  __html: feature.icon,
                }}
              />
              <h2 className="text-2xl text-customText font-bold group-hover:text-white">
                {feature.title || feature.titile}
              </h2>
              <div
                className="text-customText text-lg pt-8 group-hover:text-white transition duration-300"
                dangerouslySetInnerHTML={{ __html: feature.content }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { Features };
export default Features;
