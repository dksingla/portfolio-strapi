import React from 'react';
import dynamic from 'next/dynamic';
import FeatureCardsGrid from '../shared/feature-cards-grid';

interface DynamicZoneComponent {
  __component: string;
  id: number;
  [key: string]: any;
}

interface Props {
  dynamicZone: DynamicZoneComponent[];
  locale: string;
}

const componentMapping: { [key: string]: any } = {
  'dynamic-zone.home-hero-section': dynamic(() => import('./home-hero-section').then(mod => mod.HomeHeroSection), { ssr: false }),
  'shared.feature-card': dynamic(() => import('../shared/feature-card'), { ssr: false }),
  'dynamic-zone.hero': dynamic(() => import('./hero').then(mod => mod.Hero), { ssr: false }),
  'dynamic-zone.features': dynamic(() => import('./features').then(mod => mod.Features), { ssr: false }),
  'dynamic-zone.testimonials': dynamic(() => import('./testimonials').then(mod => mod.Testimonials), { ssr: false }),
  'dynamic-zone.how-it-works': dynamic(() => import('./how-it-works').then(mod => mod.HowItWorks), { ssr: false }),
  'dynamic-zone.brands': dynamic(() => import('./brands').then(mod => mod.Brands), { ssr: false }),
  'dynamic-zone.pricing': dynamic(() => import('./pricing').then(mod => mod.Pricing), { ssr: false }),
  'dynamic-zone.launches': dynamic(() => import('./launches').then(mod => mod.Launches), { ssr: false }),
  'dynamic-zone.cta': dynamic(() => import('./cta').then(mod => mod.CTA), { ssr: false }),
  'dynamic-zone.form-next-to-section': dynamic(() => import('./form-next-to-section').then(mod => mod.FormNextToSection), { ssr: false }),
  'dynamic-zone.faq': dynamic(() => import('./faq').then(mod => mod.FAQ), { ssr: false }),
  'dynamic-zone.related-products': dynamic(() => import('./related-products').then(mod => mod.RelatedProducts), { ssr: false }),
  'dynamic-zone.related-articles': dynamic(() => import('./related-articles').then(mod => mod.RelatedArticles), { ssr: false })
}

const DynamicZoneManager: React.FC<Props> = ({ dynamicZone, locale }) => {
  // Group consecutive feature cards together
  const groupedComponents: (DynamicZoneComponent | DynamicZoneComponent[])[] = [];
  let currentFeatureGroup: DynamicZoneComponent[] = [];

  dynamicZone.forEach((component) => {
    if (component.__component === 'shared.feature-card') {
      currentFeatureGroup.push(component);
    } else {
      // If we have accumulated feature cards, add them as a group
      if (currentFeatureGroup.length > 0) {
        groupedComponents.push([...currentFeatureGroup]);
        currentFeatureGroup = [];
      }
      // Add the non-feature-card component
      groupedComponents.push(component);
    }
  });

  // Don't forget the last group if it ends with feature cards
  if (currentFeatureGroup.length > 0) {
    groupedComponents.push([...currentFeatureGroup]);
  }

  return (
    <div>
      {groupedComponents.map((item, index) => {
        // Handle feature card groups
        if (Array.isArray(item)) {
          return (
            <FeatureCardsGrid 
              key={`feature-group-${index}`} 
              cards={item as any[]} 
              locale={locale} 
            />
          );
        }
        
        // Handle individual components
        const Component = componentMapping[item.__component];
        if (!Component) {
          console.warn(`No component found for: ${item.__component}`);
          return null;
        }
        return <Component key={item.id} {...item} locale={locale} />;
      })}
    </div>
  );
};

export default DynamicZoneManager;
