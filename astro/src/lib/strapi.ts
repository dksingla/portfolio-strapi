import * as qs from 'qs';
import axios from 'axios';

interface StrapiData {
  id: number;
  [key: string]: any;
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

/**
 * Fetch content from Strapi at build time (SSG)
 * @param contentType - The Strapi content type (e.g., 'pages', 'articles')
 * @param params - Query parameters (filters, populate, etc.)
 * @param spreadData - Whether to spread the data array to a single object
 */
export async function fetchContentType(
  contentType: string,
  params: Record<string, unknown> = {},
  spreadData?: boolean
): Promise<any> {
  const query = qs.stringify(params, { encodeValuesOnly: true });

  const baseUrl = import.meta.env.STRAPI_URL;
  if (!baseUrl) {
    throw new Error('Missing STRAPI_URL in environment variables');
  }

  const url = `${baseUrl}/api/${contentType}?${query}`;

  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${import.meta.env.STRAPI_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    const jsonData: StrapiResponse = response.data;
    return spreadData ? spreadStrapiData(jsonData) : jsonData;
  } catch (error) {
    console.error('❌ FetchContentTypeError:', error);
    return null;
  }
}
