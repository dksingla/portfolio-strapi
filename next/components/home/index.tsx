import React from 'react';
import FeatureCardsGrid from '@/components/shared/feature-cards-grid';
import HomeHeroSection from '@/components/dynamic-zone/home-hero-section';

interface HomeProps {
  pageData: {
    hero?: {
      topHeading?: string;
      description?: string;
      role?: string;
      skills?: any[];
      social?: any[];
      profileUrl?: any;
      name?: string;
    };
    features?: any[];
  };
}

const Home: React.FC<HomeProps> = ({ pageData }) => {
  return (
    <div>
      {/* Hero Section */}
      {pageData.hero && (
        <HomeHeroSection
          topHeading={pageData.hero.topHeading}
          description={pageData.hero.description}
          role={pageData.hero.role}
          skills={pageData.hero.skills}
          social={pageData.hero.social}
          profileUrl={pageData.hero.profileUrl}
          name={pageData.hero.name}
        />
      )}

      {/* Features Section */}
      {pageData.features && pageData.features.length > 0 && (
        <FeatureCardsGrid cards={pageData.features} />
      )}
    </div>
  );
};

export default Home;
