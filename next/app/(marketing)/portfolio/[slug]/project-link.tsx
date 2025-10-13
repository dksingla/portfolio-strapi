'use client';

import { Icon } from '@iconify/react';

interface ProjectLinkProps {
  link: string;
}

const ProjectLink: React.FC<ProjectLinkProps> = ({ link }) => {
  const handleClick = () => {
    if (link) {
      window.open(link, '_blank');
    }
  };

  return (
    <div className="flex md:justify-center cursor-pointer mt-2">
      <p
        className="inline-flex items-center text-white hover:text-customRed"
        onClick={handleClick}
      >
        Open Project <Icon icon="ep:right" className="pl-2 text-3xl" />
      </p>
    </div>
  );
};

export default ProjectLink;
