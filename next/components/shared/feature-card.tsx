import Image from "next/image";
import { strapiImage } from '@/lib/strapi/strapiImage';

interface FeatureCardProps {
  id?: number;
  title: string;
  content: string;
  icon: {
    url: string;
    alternativeText?: string;
  };
  locale?: string;
  __component?: string;
}

const FeatureCard = ({ title, content, icon }: FeatureCardProps) => {
  return (
    <div className="py-12 px-8 border-neutral-800 border-y-4 rounded-2xl shadow-2xl bg-customBg hover:bg-neutral-900 transition duration-300 group">
      <div className="flex flex-col space-y-4">
        <Image 
          src={strapiImage(icon.url)} 
          alt={icon.alternativeText || 'Feature icon'} 
          width={100} 
          height={100} 
        />
        <h2 className="text-2xl text-customText font-bold group-hover:text-white">{title}</h2>
        <div className="text-customText text-lg pt-8 group-hover:text-white transition duration-300" dangerouslySetInnerHTML={{ __html: content }}/>
      </div>
    </div>
  );
};

export default FeatureCard;
