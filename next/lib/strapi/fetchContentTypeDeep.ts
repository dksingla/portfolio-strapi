/**
 * Simple fetching function for Strapi content with deep population.
 *
 * @param {string} contentType - The type of content to fetch from Strapi.
 * @return {Promise<any>} The fetched data.
 */

export default async function fetchContentTypeDeep(
  contentType: string,
): Promise<any> {
  try {
    let url: URL;
    
    // Special handling for client-review with nested repeatable components
    if (contentType === 'client-review') {
      url = new URL(`api/${contentType}?populate[reviews][populate][review][populate]=*`, process.env.NEXT_PUBLIC_API_URL);
    } else {
      // Default deep population for other content types
      url = new URL(`api/${contentType}?populate=*`, process.env.NEXT_PUBLIC_API_URL);
    }

    let response = await fetch(url.href, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
    });

    // If that fails, try without populate
    if (!response.ok) {
      console.warn(`Deep populate failed, trying without populate for ${contentType}`);
      url = new URL(`api/${contentType}`, process.env.NEXT_PUBLIC_API_URL);
      response = await fetch(url.href, {
        method: 'GET',
        cache: 'no-store',
      });
    }

    if (!response.ok) {
      throw new Error(`Failed to fetch data from Strapi (url=${url.toString()}, status=${response.status})`);
    }
    
    const jsonData = await response.json();
    return jsonData;
  } catch (error) {
    // Log any errors that occur during the fetch process
    console.error('FetchContentTypeDeepError', error);
    return null;
  }
}
