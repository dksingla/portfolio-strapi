const sensitiveUrlTerms = [
  "pfscores",
  "pfscore",
  "sanaldrone",
  "sanal-drone",
  "flirt",
];

const safePortfolioImage = "/images/services/services-overview.webp";

const slugMap: Record<string, string> = {
  pfscores: "financial-scoring-saas",
  "sanal-drone": "ai-video-commerce-platform",
  "mobile-dating-app": "ai-mobile-matching-platform",
};

export function privacySafePortfolioImage(url: string | undefined): string {
  if (!url) return safePortfolioImage;

  const lowerUrl = url.toLowerCase();
  if (sensitiveUrlTerms.some((term) => lowerUrl.includes(term))) {
    return safePortfolioImage;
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
