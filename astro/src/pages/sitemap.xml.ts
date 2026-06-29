import type { APIRoute } from "astro";
import { fetchContentType } from "@/lib/strapi";
import { privacySafePortfolioSlug } from "@/lib/privacySafePortfolio";
import { isPublicArticle } from "@/lib/publicContentFilters";

export const prerender = true;

const SITE_URL = import.meta.env.PUBLIC_SITE_URL || "https://deepak.tech";

const escapeXml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const normalizeDate = (value: unknown): string | undefined => {
  if (typeof value !== "string") return;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

const getItems = async (
  contentType: string,
  pathPrefix: string,
  excludeSlugs: string[] = [],
  includeItem: (item: any) => boolean = () => true,
  mapSlug: (slug: string) => string = (slug) => slug,
) => {
  const response = await fetchContentType(
    contentType,
    {
      populate: "*",
      pagination: { pageSize: 100 },
    },
    false,
  );

  const data = Array.isArray(response?.data) ? response.data : [];

  return data
    .filter(
      (item: any) =>
        item?.slug &&
        !excludeSlugs.includes(item.slug) &&
        includeItem(item),
    )
    .map((item: any) => ({
      path: `${pathPrefix}${mapSlug(item.slug)}/`,
      lastmod: normalizeDate(item.updatedAt || item.publishedAt),
    }));
};

const toUrl = ({ path, lastmod }: { path: string; lastmod?: string }) => {
  const loc = new URL(path, SITE_URL).toString();

  return [
    "  <url>",
    `    <loc>${escapeXml(loc)}</loc>`,
    lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>` : "",
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");
};

export const GET: APIRoute = async () => {
  const [pages, servicePages, articles, portfolios] = await Promise.all([
    getItems(
      "pages",
      "/",
      ["homepage"],
      (page) => !page.slug.startsWith("services-"),
    ),
    getItems(
      "pages",
      "/services/",
      ["homepage"],
      (page) => page.slug.startsWith("services-"),
      (slug) => slug.slice("services-".length),
    ),
    getItems("articles", "/blog/", [], isPublicArticle),
    getItems(
      "portfolio-pages",
      "/portfolio/",
      [],
      () => true,
      privacySafePortfolioSlug,
    ),
  ]);

  const urls = [
    { path: "/" },
    { path: "/blog/" },
    { path: "/portfolio/" },
    ...pages,
    ...servicePages,
    ...articles,
    ...portfolios,
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(toUrl),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
