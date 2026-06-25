# Architecture

## Overview

`portfolio-strapi` is a two-app repository:

- `strapi/` provides the CMS, content schemas, REST API, contact form persistence, and media/content management.
- `astro/` provides the public website, fetching Strapi content and rendering pages with Astro, React islands, Tailwind, and dynamic-zone components.

The current default branch is `main`.

## Runtime Flow

1. Editors manage site content in Strapi.
2. Strapi exposes content through generated REST endpoints and custom middleware.
3. Astro fetches content through `astro/src/lib/strapi.ts`.
4. Route pages render dynamic-zone blocks using Astro components.
5. Contact forms submit through an Astro API route and are forwarded/persisted through backend services.

## Astro Frontend

Important files:

- `astro/src/pages/index.astro` - homepage.
- `astro/src/pages/[slug].astro` - generic CMS-backed pages.
- `astro/src/pages/blog/index.astro` and `astro/src/pages/blog/[slug].astro` - blog listing and detail pages.
- `astro/src/pages/portfolio/index.astro` and `astro/src/pages/portfolio/[slug].astro` - portfolio listing and detail pages.
- `astro/src/pages/sitemap.xml.ts` - generated sitemap for static and CMS-backed routes.
- `astro/src/pages/api/recaptchaSubmit.ts` - contact/recaptcha API route.
- `astro/src/layouts/BaseLayout.astro` - base HTML layout.
- `astro/src/lib/strapi.ts` - Strapi API helper.
- `astro/src/lib/metadata.ts` - metadata helpers.
- `astro/src/lib/richTextToHtml.ts` - rich text rendering.
- `astro/src/lib/strapiImage.ts` - Strapi media URL handling.

Dynamic-zone rendering lives under `astro/src/components/dynamic-zone/`, with `DynamicZoneManager.astro` coordinating component selection.

`dynamic-zone.service-page` powers the main services page and service detail pages. Its schema includes text fields plus optional `eyebrow`, `imageUrl`, `imageAlt`, and `imageCaption` fields. `astro/src/components/dynamic-zone/ServicePage.astro` renders those values as a visual service-page hero, then renders repeatable `shared.about-details` sections as numbered content blocks.

Service-page image URLs can point to local Astro public assets under `/images/...` or Strapi-hosted uploads. Local service-page assets live under `astro/public/images/services/` and should be committed as compressed responsive WebP variants (`name-640.webp`, `name-960.webp`, `name.webp`). Strapi upload paths such as `/uploads/...` are resolved through `astro/src/lib/strapiImage.ts`.

`astro/src/lib/strapi.ts` only sends the Strapi bearer token when `STRAPI_API_TOKEN` is configured. Public endpoints can therefore be built without accidentally sending an invalid `Authorization: Bearer undefined` header.

`astro/src/layouts/BaseLayout.astro` owns canonical URLs, Open Graph/Twitter tags, and JSON-LD output. Page templates pass Strapi SEO fields through `astro/src/lib/metadata.ts`, including canonical, robots, keywords, structured data, and viewport fields when present.

`astro/public/robots.txt` allows indexing and points crawlers to `/sitemap.xml`. The sitemap route includes core pages plus CMS-backed pages, blog articles, and portfolio case studies with Strapi `updatedAt` or `publishedAt` values when available.

## Strapi Backend

Important files:

- `strapi/src/api/*/content-types/*/schema.json` - content type schemas.
- `strapi/src/components/**` - reusable Strapi component schemas.
- `strapi/src/middlewares/deepPopulate.ts` - custom population middleware for richer API responses.
- `strapi/src/api/contact-form/content-types/contact-form/lifecycles.ts` - contact form lifecycle behavior.
- `strapi/src/index.ts` - Strapi bootstrap entry.

Key content areas include pages, articles, categories, portfolios, portfolio pages, products, product pages, testimonials, FAQs, redirections, logo/global records, and contact form submissions.

`scripts/upsert-deepak-tech-seo-content.mjs` maintains the SEO service pages, related blog posts, and internal links. It supports direct Strapi API writes with `STRAPI_WRITE_TOKEN`/`STRAPI_API_TOKEN` or MCP writes with `STRAPI_MCP_AUTHORIZATION`. When service-page schema fields change, deploy Strapi first, then rerun this script so production content can store the new fields.

## Data Coupling

Astro route rendering is tightly coupled to Strapi schema names and dynamic-zone component shapes. When changing Strapi schemas:

- update matching Astro dynamic-zone components,
- update page data fetch/population logic,
- verify affected routes,
- update docs when content workflows or rendering behavior changes.

## Known Legacy Naming

The repository started from the Strapi LaunchPad example. Some root scripts and README language historically referenced Next.js. The current frontend is Astro.
