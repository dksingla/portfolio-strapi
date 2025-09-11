import React from "react";

import { Link } from "next-view-transitions";

import { strapiImage } from "@/lib/strapi/strapiImage";
import { Image } from "@/types/types";

interface Logo1Props {
  image?: Image;
  name: string;
}

export const Logo1 = ({ image, name }: Logo1Props) => {
  if (image) {
    return (
      <Link
        href="/"
        className="font-normal flex space-x-2 items-center text-sm mr-4  text-black   relative z-20"
      >
        <img
          src={strapiImage(image?.url)}
          alt={image.alternativeText}
          width={400}
          height={400}
          className="h-16 w-16 rounded-full mr-2 object-cover border-4 border-gray-600"
        />

        <span className="text-white font-bold text-xl">{name}</span>
      </Link>
    );
  }

  return null;
};
