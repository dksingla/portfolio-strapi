/**
 * Get full URL for Strapi image
 * @param url - Relative or absolute URL from Strapi
 */
export function strapiImage(url: string | undefined): string {
  if (!url) {
    return '/placeholder-profile.jpg';
  }

  // If already absolute URL, return as is
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  // Otherwise, prepend Strapi URL
  const baseUrl = import.meta.env.STRAPI_URL || 'http://localhost:1337';
  return `${baseUrl}${url}`;
}
