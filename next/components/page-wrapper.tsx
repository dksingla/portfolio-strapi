import React from 'react';

import { AmbientColor } from '@/components/decorations/ambient-color';

interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <div className="relative overflow-hidden w-full my-32">
      {/* <AmbientColor /> */}
      {children}
    </div>
  );
};

export default PageWrapper;
