import type { Schema, Struct } from '@strapi/strapi';

export interface CardsGlobeCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_globe_cards';
  info: {
    description: '';
    displayName: 'Globe_Card';
    icon: 'dashboard';
  };
  attributes: {
    description: Schema.Attribute.String;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    title: Schema.Attribute.String;
  };
}

export interface CardsGraphCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_graph_cards';
  info: {
    description: '';
    displayName: 'Graph_Card';
    icon: 'dashboard';
  };
  attributes: {
    description: Schema.Attribute.String;
    highlighted_text: Schema.Attribute.String;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    title: Schema.Attribute.String;
    top_items: Schema.Attribute.Component<'items.graph-card-top-items', true>;
  };
}

export interface CardsRayCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_ray_cards';
  info: {
    description: '';
    displayName: 'Ray_Card';
    icon: 'dashboard';
  };
  attributes: {
    after_ray_items: Schema.Attribute.Component<'items.ray-items', false>;
    before_ray_items: Schema.Attribute.Component<'items.ray-items', false>;
    description: Schema.Attribute.String;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    title: Schema.Attribute.String;
  };
}

export interface CardsResumeCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_resume_cards';
  info: {
    displayName: 'Resume_Card';
  };
  attributes: {
    content: Schema.Attribute.Text;
    rating: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface CardsSkillCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_skill_cards';
  info: {
    displayName: 'Skill_Card';
  };
  attributes: {
    name: Schema.Attribute.String;
    percentage: Schema.Attribute.String;
  };
}

export interface DynamicZoneAbout extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_abouts';
  info: {
    displayName: 'about';
  };
  attributes: {
    descriptionBottom: Schema.Attribute.Text;
    descriptionTop: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    points: Schema.Attribute.Component<'shared.points', true>;
  };
}

export interface DynamicZoneAboutPage extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_about_pages';
  info: {
    displayName: 'aboutPage';
  };
  attributes: {
    description: Schema.Attribute.Text;
    details: Schema.Attribute.Component<'shared.about-details', true>;
    experience: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
    points: Schema.Attribute.Component<'shared.about-points', true>;
    pointsHeading: Schema.Attribute.String;
  };
}

export interface DynamicZoneBrands extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_brands';
  info: {
    description: '';
    displayName: 'Brands';
    icon: 'bulletList';
  };
  attributes: {
    heading: Schema.Attribute.String;
    logos: Schema.Attribute.Relation<'oneToMany', 'api::logo.logo'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneClients extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_clients';
  info: {
    displayName: 'Clients';
  };
  attributes: {
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface DynamicZoneContact extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_contact_s';
  info: {
    displayName: 'Contact ';
  };
  attributes: {
    alt: Schema.Attribute.Blocks;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    note: Schema.Attribute.Text;
  };
}

export interface DynamicZoneCta extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_ctas';
  info: {
    description: '';
    displayName: 'CTA';
    icon: 'cursor';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneFaq extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_faqs';
  info: {
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    faqs: Schema.Attribute.Relation<'oneToMany', 'api::faq.faq'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneFeatures extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_features';
  info: {
    displayName: 'Features';
  };
  attributes: {
    Features: Schema.Attribute.Component<'shared.feature-card', true>;
    heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneFormNextToSection extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_form_next_to_sections';
  info: {
    description: '';
    displayName: 'Form_Next_To_Section';
    icon: 'book';
  };
  attributes: {
    form: Schema.Attribute.Component<'shared.form', false>;
    heading: Schema.Attribute.String;
    section: Schema.Attribute.Component<'shared.section', false>;
    social_media_icon_links: Schema.Attribute.Component<
      'shared.social-media-icon-links',
      true
    >;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneGrids extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_grids';
  info: {
    displayName: 'blogs';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    blogTitle: Schema.Attribute.String;
  };
}

export interface DynamicZoneHero extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_heroes';
  info: {
    description: '';
    displayName: 'Hero';
    icon: 'layout';
  };
  attributes: {
    bio: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    cta: Schema.Attribute.Component<'shared.ctaa', true>;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.String;
    profileImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DynamicZoneHireMe extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_hire_mes';
  info: {
    displayName: 'hireMe';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    whyList: Schema.Attribute.Component<'shared.keys', true>;
  };
}

export interface DynamicZoneHow extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_hows';
  info: {
    displayName: 'how';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'shared.how-steps', true>;
  };
}

export interface DynamicZoneHowItWorks extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_how_it_works';
  info: {
    description: '';
    displayName: 'How_It_Works';
    icon: 'question';
  };
  attributes: {
    heading: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'shared.steps', true>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneLaunches extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_launches';
  info: {
    description: '';
    displayName: 'Launches';
    icon: 'rocket';
  };
  attributes: {
    heading: Schema.Attribute.String;
    launches: Schema.Attribute.Component<'shared.launches', true>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZonePortfolios extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_portfolios';
  info: {
    displayName: 'portfolios';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    portfolio_pages: Schema.Attribute.Relation<
      'oneToMany',
      'api::portfolio-page.portfolio-page'
    >;
  };
}

export interface DynamicZonePricing extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_pricings';
  info: {
    description: '';
    displayName: 'Pricing';
    icon: 'shoppingCart';
  };
  attributes: {
    heading: Schema.Attribute.String;
    plans: Schema.Attribute.Relation<'oneToMany', 'api::plan.plan'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneProcess extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_processes';
  info: {
    displayName: 'process';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    process: Schema.Attribute.Component<'shared.process-card', true>;
  };
}

export interface DynamicZoneRelatedArticles extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_related_articles';
  info: {
    description: '';
    displayName: 'related_articles';
    icon: 'bulletList';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneRelatedProducts extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_related_products';
  info: {
    displayName: 'Related_Products';
    icon: 'stack';
  };
  attributes: {
    heading: Schema.Attribute.String;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneResume extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_resumes';
  info: {
    displayName: 'Resume';
  };
  attributes: {
    experience: Schema.Attribute.Component<'items.experience', false>;
    main_heading: Schema.Attribute.String;
    top_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneReviews extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_reviews';
  info: {
    displayName: 'reviews';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface DynamicZoneServicePage extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_service_pages';
  info: {
    displayName: 'servicePage';
  };
  attributes: {
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    services: Schema.Attribute.Component<'shared.about-details', true>;
  };
}

export interface DynamicZoneTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_testimonials';
  info: {
    description: '';
    displayName: 'Testimonials';
    icon: 'emotionHappy';
  };
  attributes: {
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface GlobalFeature extends Struct.ComponentSchema {
  collectionName: 'components_global_features';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    description: '';
    displayName: 'Footer';
    icon: 'apps';
  };
  attributes: {
    built_with: Schema.Attribute.String;
    copyright: Schema.Attribute.String;
    description: Schema.Attribute.String;
    designed_developed_by: Schema.Attribute.String;
    internal_links: Schema.Attribute.Component<'shared.link', true>;
    logo: Schema.Attribute.Relation<'oneToOne', 'api::logo.logo'>;
    policy_links: Schema.Attribute.Component<'shared.link', true>;
    social_media_links: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface GlobalNavbar extends Struct.ComponentSchema {
  collectionName: 'components_global_navbars';
  info: {
    displayName: 'Navbar';
    icon: 'bold';
  };
  attributes: {
    left_navbar_items: Schema.Attribute.Component<'shared.link', true>;
    logo: Schema.Attribute.Relation<'oneToOne', 'api::logo.logo'>;
    right_navbar_items: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface ItemsEductaion extends Struct.ComponentSchema {
  collectionName: 'components_items_eductaions';
  info: {
    displayName: 'resumeContent';
  };
  attributes: {
    card: Schema.Attribute.Component<'cards.resume-card', true>;
    heading: Schema.Attribute.String;
    time: Schema.Attribute.String;
  };
}

export interface ItemsExperience extends Struct.ComponentSchema {
  collectionName: 'components_items_experiences';
  info: {
    displayName: 'Experience';
  };
  attributes: {
    education: Schema.Attribute.Component<'items.eductaion', false>;
    experience: Schema.Attribute.Component<'items.eductaion', false>;
    skills: Schema.Attribute.Component<'items.skills', false>;
  };
}

export interface ItemsGraphCardTopItems extends Struct.ComponentSchema {
  collectionName: 'components_items_graph_card_top_items';
  info: {
    displayName: 'Graph_Card_Top_Items';
    icon: 'bulletList';
  };
  attributes: {
    number: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface ItemsHeading extends Struct.ComponentSchema {
  collectionName: 'components_items_headings';
  info: {
    displayName: 'heading';
  };
  attributes: {
    highlight: Schema.Attribute.Component<'shared.perks', false>;
    prefix: Schema.Attribute.Component<'shared.perks', false>;
    suffix: Schema.Attribute.Component<'shared.perks', false>;
  };
}

export interface ItemsInput extends Struct.ComponentSchema {
  collectionName: 'components_items_inputs';
  info: {
    description: '';
    displayName: 'Input';
    icon: 'apps';
  };
  attributes: {
    name: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<
      [
        'text',
        'email',
        'password',
        'submit',
        'textarea',
        'button',
        'checkbox',
        'color',
        'date',
        'datetime-local',
        'file',
        'hidden',
        'image',
        'month',
        'number',
        'radio',
        'range',
        'reset',
        'search',
        'tel',
        'time',
        'url',
        'week',
      ]
    > &
      Schema.Attribute.DefaultTo<'text'>;
  };
}

export interface ItemsLeftNavbarItems extends Struct.ComponentSchema {
  collectionName: 'components_items_left_navbar_items';
  info: {
    displayName: 'Left_Navbar_Items';
    icon: 'bulletList';
  };
  attributes: {
    name: Schema.Attribute.String;
    URL: Schema.Attribute.String;
  };
}

export interface ItemsRayItems extends Struct.ComponentSchema {
  collectionName: 'components_items_ray_items';
  info: {
    description: '';
    displayName: 'Ray_Card_Items';
    icon: 'bulletList';
  };
  attributes: {
    item_1: Schema.Attribute.String;
    item_2: Schema.Attribute.String;
    item_3: Schema.Attribute.String;
  };
}

export interface ItemsReviews extends Struct.ComponentSchema {
  collectionName: 'components_items_reviews';
  info: {
    displayName: 'reviews';
  };
  attributes: {
    review: Schema.Attribute.Component<'shared.review', true>;
    title: Schema.Attribute.String;
  };
}

export interface ItemsSkillData extends Struct.ComponentSchema {
  collectionName: 'components_items_skill_data';
  info: {
    displayName: 'skillData';
  };
  attributes: {
    skillInfo: Schema.Attribute.Component<'cards.skill-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface ItemsSkills extends Struct.ComponentSchema {
  collectionName: 'components_items_skills';
  info: {
    displayName: 'skills';
  };
  attributes: {
    skill: Schema.Attribute.Component<'items.skill-data', true>;
  };
}

export interface SharedAboutDetails extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_details';
  info: {
    displayName: 'about_details';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
  };
}

export interface SharedAboutPoints extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_points';
  info: {
    displayName: 'about_points';
  };
  attributes: {
    point: Schema.Attribute.Text;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    description: '';
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    target: Schema.Attribute.Enumeration<
      ['_blank', '_self', '_parent', '_top']
    >;
    text: Schema.Attribute.String;
    URL: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<
      ['simple', 'outline', 'primary', 'muted']
    > &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedCtaa extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctaas';
  info: {
    displayName: 'ctaa';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface SharedFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_cards';
  info: {
    displayName: 'Feature_card';
  };
  attributes: {
    content: Schema.Attribute.Text;
    icon: Schema.Attribute.Text;
    titile: Schema.Attribute.String;
  };
}

export interface SharedFeatures extends Struct.ComponentSchema {
  collectionName: 'components_shared_features';
  info: {
    displayName: 'features';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedForm extends Struct.ComponentSchema {
  collectionName: 'components_shared_forms';
  info: {
    description: '';
    displayName: 'Form';
    icon: 'paperPlane';
  };
  attributes: {
    inputs: Schema.Attribute.Component<'items.input', true>;
  };
}

export interface SharedHowSteps extends Struct.ComponentSchema {
  collectionName: 'components_shared_how_steps';
  info: {
    displayName: 'howSteps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String;
    subHeading: Schema.Attribute.String;
  };
}

export interface SharedKeys extends Struct.ComponentSchema {
  collectionName: 'components_shared_keys';
  info: {
    displayName: 'keys';
  };
  attributes: {
    point: Schema.Attribute.Blocks;
  };
}

export interface SharedKeyword extends Struct.ComponentSchema {
  collectionName: 'components_shared_keywords';
  info: {
    displayName: 'Keyword';
  };
  attributes: {
    title: Schema.Attribute.String;
    values: Schema.Attribute.Component<'shared.keyword-value', true>;
  };
}

export interface SharedKeywordValue extends Struct.ComponentSchema {
  collectionName: 'components_shared_keyword_values';
  info: {
    displayName: 'Keyword Value';
  };
  attributes: {
    value: Schema.Attribute.String;
  };
}

export interface SharedLaunches extends Struct.ComponentSchema {
  collectionName: 'components_shared_launches';
  info: {
    description: '';
    displayName: 'Launches';
    icon: 'rocket';
  };
  attributes: {
    description: Schema.Attribute.String;
    mission_number: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    target: Schema.Attribute.Enumeration<
      ['_blank', '_self', '_parent', '_top']
    >;
    text: Schema.Attribute.String;
    URL: Schema.Attribute.String;
  };
}

export interface SharedLinkIcon extends Struct.ComponentSchema {
  collectionName: 'components_shared_link_icons';
  info: {
    displayName: 'Link_Icon';
  };
  attributes: {};
}

export interface SharedPerks extends Struct.ComponentSchema {
  collectionName: 'components_shared_perks';
  info: {
    description: '';
    displayName: 'Perks';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface SharedPoints extends Struct.ComponentSchema {
  collectionName: 'components_shared_points';
  info: {
    displayName: 'points';
  };
  attributes: {
    text: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedProcessCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_process_cards';
  info: {
    displayName: 'processCard';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Component<'shared.svg-icon-card', true>;
    iconsHeading: Schema.Attribute.String;
    key: Schema.Attribute.Component<'shared.perks', true>;
    name: Schema.Attribute.String;
    subHeading: Schema.Attribute.String;
  };
}

export interface SharedReview extends Struct.ComponentSchema {
  collectionName: 'components_shared_reviews';
  info: {
    displayName: 'Review';
  };
  attributes: {
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String;
  };
}

export interface SharedSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_sections';
  info: {
    displayName: 'Section';
    icon: 'cursor';
  };
  attributes: {
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
    users: Schema.Attribute.Component<'shared.user', true>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.Text & Schema.Attribute.Required;
    metaViewport: Schema.Attribute.String;
    ogDescription: Schema.Attribute.Text;
    ogTitle: Schema.Attribute.String;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedSingleText extends Struct.ComponentSchema {
  collectionName: 'components_shared_single_texts';
  info: {
    displayName: 'Single_Text';
  };
  attributes: {
    icon: Schema.Attribute.String;
  };
}

export interface SharedSocialMediaIconLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_media_icon_links';
  info: {
    description: '';
    displayName: 'Social_Media_Icon_Links';
    icon: 'expand';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface SharedSteps extends Struct.ComponentSchema {
  collectionName: 'components_shared_steps';
  info: {
    description: '';
    displayName: 'Steps';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedSvgIconCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_svg_icon_cards';
  info: {
    displayName: 'svgIconCard';
  };
  attributes: {
    name: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface SharedUser extends Struct.ComponentSchema {
  collectionName: 'components_shared_users';
  info: {
    description: '';
    displayName: 'User';
    icon: 'user';
  };
  attributes: {
    firstname: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    job: Schema.Attribute.String;
    lastname: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'cards.globe-card': CardsGlobeCard;
      'cards.graph-card': CardsGraphCard;
      'cards.ray-card': CardsRayCard;
      'cards.resume-card': CardsResumeCard;
      'cards.skill-card': CardsSkillCard;
      'dynamic-zone.about': DynamicZoneAbout;
      'dynamic-zone.about-page': DynamicZoneAboutPage;
      'dynamic-zone.brands': DynamicZoneBrands;
      'dynamic-zone.clients': DynamicZoneClients;
      'dynamic-zone.contact': DynamicZoneContact;
      'dynamic-zone.cta': DynamicZoneCta;
      'dynamic-zone.faq': DynamicZoneFaq;
      'dynamic-zone.features': DynamicZoneFeatures;
      'dynamic-zone.form-next-to-section': DynamicZoneFormNextToSection;
      'dynamic-zone.grids': DynamicZoneGrids;
      'dynamic-zone.hero': DynamicZoneHero;
      'dynamic-zone.hire-me': DynamicZoneHireMe;
      'dynamic-zone.how': DynamicZoneHow;
      'dynamic-zone.how-it-works': DynamicZoneHowItWorks;
      'dynamic-zone.launches': DynamicZoneLaunches;
      'dynamic-zone.portfolios': DynamicZonePortfolios;
      'dynamic-zone.pricing': DynamicZonePricing;
      'dynamic-zone.process': DynamicZoneProcess;
      'dynamic-zone.related-articles': DynamicZoneRelatedArticles;
      'dynamic-zone.related-products': DynamicZoneRelatedProducts;
      'dynamic-zone.resume': DynamicZoneResume;
      'dynamic-zone.reviews': DynamicZoneReviews;
      'dynamic-zone.service-page': DynamicZoneServicePage;
      'dynamic-zone.testimonials': DynamicZoneTestimonials;
      'global.feature': GlobalFeature;
      'global.footer': GlobalFooter;
      'global.navbar': GlobalNavbar;
      'items.eductaion': ItemsEductaion;
      'items.experience': ItemsExperience;
      'items.graph-card-top-items': ItemsGraphCardTopItems;
      'items.heading': ItemsHeading;
      'items.input': ItemsInput;
      'items.left-navbar-items': ItemsLeftNavbarItems;
      'items.ray-items': ItemsRayItems;
      'items.reviews': ItemsReviews;
      'items.skill-data': ItemsSkillData;
      'items.skills': ItemsSkills;
      'shared.about-details': SharedAboutDetails;
      'shared.about-points': SharedAboutPoints;
      'shared.button': SharedButton;
      'shared.ctaa': SharedCtaa;
      'shared.feature-card': SharedFeatureCard;
      'shared.features': SharedFeatures;
      'shared.form': SharedForm;
      'shared.how-steps': SharedHowSteps;
      'shared.keys': SharedKeys;
      'shared.keyword': SharedKeyword;
      'shared.keyword-value': SharedKeywordValue;
      'shared.launches': SharedLaunches;
      'shared.link': SharedLink;
      'shared.link-icon': SharedLinkIcon;
      'shared.perks': SharedPerks;
      'shared.points': SharedPoints;
      'shared.process-card': SharedProcessCard;
      'shared.review': SharedReview;
      'shared.section': SharedSection;
      'shared.seo': SharedSeo;
      'shared.single-text': SharedSingleText;
      'shared.social-media-icon-links': SharedSocialMediaIconLinks;
      'shared.steps': SharedSteps;
      'shared.svg-icon-card': SharedSvgIconCard;
      'shared.user': SharedUser;
    }
  }
}
