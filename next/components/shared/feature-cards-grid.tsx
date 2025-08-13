import React from 'react';
import FeatureCard from './feature-card';

interface FeatureCardData {
  id: number;
  title: string;
  content: string;
  icon: {
    url: string;
    alternativeText?: string;
  };
  __component: string;
}

interface FeatureCardsGridProps {
  cards: FeatureCardData[];
  locale?: string;
}

const FeatureCardsGrid: React.FC<FeatureCardsGridProps> = ({ cards, locale }) => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card) => (
          <FeatureCard
            key={card.id}
            id={card.id}
            title={card.title}
            content={card.content}
            icon={card.icon}
            locale={locale}
            __component={card.__component}
          />
        ))}
      </div>
    </div>
  );
};

export default FeatureCardsGrid;
