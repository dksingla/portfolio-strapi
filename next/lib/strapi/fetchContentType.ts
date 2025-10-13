import { draftMode } from 'next/headers';
import qs from 'qs';

/**
 * Fetches data for a specified Strapi content type.
 *
 * @param {string} contentType - The type of content to fetch from Strapi.
 * @param {string} params - Query parameters to append to the API request.
 * @return {Promise<object>} The fetched data.
 */

interface StrapiData {
  id: number;
  [key: string]: any; // Allow for any additional fields
}

interface StrapiResponse {
  data: StrapiData | StrapiData[];
}

export function spreadStrapiData(data: StrapiResponse): StrapiData | null {
  if (Array.isArray(data.data) && data.data.length > 0) {
    return data.data[0];
  }
  if (!Array.isArray(data.data)) {
    return data.data;
  }
  return null;
}

export default async function fetchContentType(
  contentType: string,
  params: Record<string, unknown> = {},
  spreadData?: boolean
): Promise<any> {
  try {
    const queryParams = {
      ...params,
      _t: Date.now(), // Add timestamp to prevent caching
    };

    // Only check draft mode if not in static generation
    let isDraftMode = false;
    try {
      const { isEnabled } = await draftMode();
      isDraftMode = isEnabled;
    } catch (error) {
      // If draftMode() fails during static generation, assume not in draft mode
      isDraftMode = false;
    }

    // Construct the full URL for the API request
    const url = new URL(`api/${contentType}`, process.env.NEXT_PUBLIC_API_URL);

    // Use different cache strategies based on context
    const cacheStrategy = isDraftMode ? 'no-store' : 'force-cache';

    // Perform the fetch request with the provided query parameters
    const response = await fetch(`${url.href}?${qs.stringify(queryParams)}`, {
      method: 'GET',
      cache: cacheStrategy,
      next: isDraftMode ? { revalidate: 0 } : { revalidate: 3600 }, // 1 hour revalidation for static generation
      headers: {
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
    });

    if (!response.ok) {
      // Get the error response body for debugging
      let errorBody = '';
      try {
        errorBody = await response.text();
      } catch (e) {
        errorBody = 'Could not read error response';
      }

      console.error('Strapi API Error Details:', {
        url: url.toString(),
        status: response.status,
        statusText: response.statusText,
        errorBody: errorBody,
      });

      throw new Error(
        `Failed to fetch data from Strapi (url=${url.toString()}, status=${response.status}): ${errorBody}`
      );
    }
    const jsonData: StrapiResponse = await response.json();
    return spreadData ? spreadStrapiData(jsonData) : jsonData;
  } catch (error) {
    // Log any errors that occur during the fetch process
    console.error('FetchContentTypeError', error);
    // Return appropriate fallback based on expected data structure
    // return spreadData ? null : { data: [] };
  }
}
