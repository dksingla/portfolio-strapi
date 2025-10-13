import { Link } from 'next-view-transitions';
import React from 'react';

import { BlurImage } from './blur-image';
import { strapiImage } from '@/lib/strapi/strapiImage';
import { Image } from '@/types/types';

export const Logo = ({ image, name }: { image?: Image; name?: string }) => {
  if (image) {
    return (
      <Link
        href="/"
        className="font-normal flex space-x-2 items-center text-sm mr-4  text-black   relative z-20"
      >
        <BlurImage
          src={strapiImage(image?.url)}
          alt={image.alternativeText}
          width={200}
          height={200}
          className="h-16 w-16 rounded-full mr-2 object-cover border-4 border-gray-600"
        />

        <span className="text-white font-bold text-xl">{name || 'Logo'}</span>
      </Link>
    );
  }

  return;
};
