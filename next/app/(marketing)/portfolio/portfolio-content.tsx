'use client';

import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { strapiImage } from '@/lib/strapi/strapiImage';

interface PortfolioCardProps {
  category: string;
  title: string;
  imgSrc: string;
  likes: number;
  slug: string;
}

interface PortfolioItem {
  id: number;
  slug: string;
  title: string;
  projectcategory: string;
  image: {
    url: string;
    alternativeText?: string;
  };
  likes: number;
}

interface PortfolioContentProps {
  portfolios: PortfolioItem[];
}

const PortfolioCard = ({
  category,
  title,
  imgSrc,
  likes,
  slug,
}: PortfolioCardProps) => {
  return (
    <div className="h-96 p-4 rounded-2xl transition-all duration-300 shadow-md shadow-neutral-700 ease-in-out hover:bg-stone-800">
      <div className="overflow-hidden rounded-lg h-2/3">
        <Image
          src={imgSrc}
          alt={title}
          className="object-cover w-full h-full transform transition-transform duration-300 ease-in-out hover:scale-150"
          height={400}
          width={400}
        />
      </div>
      <div className="flex justify-between items-center my-4">
        <h3 className="text-customRed text-xs font-normal">{category}</h3>
        <div className="flex gap-1">
          <span className="cursor-pointer">
            <Icon
              icon="weui:like-outlined"
              className="hover:text-customRed text-xl font-bold pt-1"
            />
          </span>
          <span>{likes}</span>
        </div>
      </div>
      <h2 className="text-xl font-bold mb-4 hover:text-customRed cursor-pointer group flex items-center">
        {title}
        <span className="icon-arrow-right ml-2">
          <Icon
            icon="humbleicons:arrow-right-up"
            className="text-customRed text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-in-out"
          />
        </span>
      </h2>
    </div>
  );
};

const PortfolioGrid: React.FC<PortfolioContentProps> = ({ portfolios }) => {
  return (
    <div className="flex items-center justify-center py-40 bg-customBg">
      <div className="container mx-auto pb-10">
        <div>
          <p className="text-customRed uppercase text-sm font-light text-center">
            Visit my portfolio and keep your feedback
          </p>
          <h1 className="text-5xl font-bold text-center my-5">My Portfolio</h1>
        </div>
        <div className="container mx-auto md:px-4 px-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {portfolios.map((item) => (
            <div key={item.id} className="mb-6">
              <Link href={`/portfolio/${item.slug}`}>
                <PortfolioCard
                  category={item.projectcategory}
                  title={item.title}
                  imgSrc={strapiImage(item.image?.url)}
                  likes={item.likes}
                  slug={item.slug}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PortfolioContent: React.FC<PortfolioContentProps> = ({ portfolios }) => {
  return <PortfolioGrid portfolios={portfolios} />;
};

export default PortfolioContent;
