const sensitiveUrlTerms = [
  "pfscores",
  "pfscore",
  "sanaldrone",
  "sanal-drone",
  "flirt",
  "mobile_dating_app",
  "mobile-dating-app",
];

const defaultSafePortfolioImage = "/images/services/services-overview.webp";

const safePortfolioImageBySlug: Record<string, string> = {
  pfscores: "/images/portfolio/financial-scoring-saas-dashboard.png",
  "sanal-drone": "/images/portfolio/sanaldrone-preview-settings.png",
  "mobile-dating-app": "/images/portfolio/ai-mobile-matching-app-mockup.png",
  "financial-scoring-saas": "/images/portfolio/financial-scoring-saas-dashboard.png",
  "ai-mobile-matching-platform": "/images/portfolio/ai-mobile-matching-app-mockup.png",
  "ai-video-commerce-platform": "/images/portfolio/sanaldrone-preview-settings.png",
};

const slugMap: Record<string, string> = {
  pfscores: "financial-scoring-saas",
  "sanal-drone": "ai-video-commerce-platform",
  "mobile-dating-app": "ai-mobile-matching-platform",
};

export function privacySafePortfolioImage(url: string | undefined, slug?: string): string {
  const safeImageForSlug = slug ? safePortfolioImageBySlug[slug] : undefined;

  if (!url) return safeImageForSlug || defaultSafePortfolioImage;

  const lowerUrl = url.toLowerCase();
  if (sensitiveUrlTerms.some((term) => lowerUrl.includes(term))) {
    return safeImageForSlug || defaultSafePortfolioImage;
  }

  return url;
}

export function hasSensitivePublicUrl(url: string | undefined): boolean {
  if (!url) return false;

  const lowerUrl = url.toLowerCase();
  return sensitiveUrlTerms.some((term) => lowerUrl.includes(term));
}

export function privacySafePortfolioSlug(slug: string | undefined): string {
  if (!slug) return "";
  return slugMap[slug] || slug;
}
