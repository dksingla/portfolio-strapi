# Runbook

## Prerequisites

- Node.js compatible with the apps.
- Yarn 4 for root workspace commands.
- npm available for `astro/` and `strapi/` package scripts.
- Environment files for `astro/` and `strapi/`.

## Initial Setup

From the repository root:

```bash
yarn install
yarn setup:strapi
yarn setup:next
```

`setup:next` is a legacy script name that currently prepares the Astro app.

## Run Locally

Run both Strapi and Astro:

```bash
yarn dev
```

Run Strapi only:

```bash
cd strapi
npm run develop
```

Run Astro only:

```bash
cd astro
npm run dev
```

## Seed and Export Strapi Data

```bash
yarn seed
yarn export
```

The seed/export commands use the data export configured under `strapi/`.

## SEO Service Content Upsert

The SEO service pages and related blog content are maintained by:

```bash
node scripts/upsert-deepak-tech-seo-content.mjs
```

Set `STRAPI_URL` and `PUBLIC_SITE_URL` for the target environment. For writes, provide either `STRAPI_WRITE_TOKEN`/`STRAPI_API_TOKEN` or `STRAPI_MCP_AUTHORIZATION`.

When the script writes fields that were added to Strapi schemas, deploy Strapi first, then run the upsert. Otherwise Strapi may reject or ignore fields that the live schema does not know yet.

## Build Checks

Astro:

```bash
cd astro
npm run build
```

For production-content verification, set the public API URL explicitly:

```bash
STRAPI_URL=https://api.deepak.tech PUBLIC_SITE_URL=https://deepak.tech npm run build
```

`STRAPI_API_TOKEN` is optional for public Strapi endpoints. When it is not set, Astro omits the Authorization header instead of sending an invalid bearer token.

Strapi:

```bash
cd strapi
npm run build
```

Formatting:

```bash
yarn check:format
```

## Common Verification

After Strapi schema or content changes:

1. Start Strapi.
2. Start Astro.
3. Verify homepage, generic pages, blog listing/detail, portfolio listing/detail, and contact form routes.
4. Check browser console and server logs for missing fields or population issues.

After service-page image/content updates:

1. Run the SEO service content upsert against the target Strapi instance.
2. Verify `/services/`, `/services/saas-architecture-consultant-for-startups/`, and `/services/ai-saas-development-integration-services/`.
3. Confirm the pages include service WebP images, `srcset` variants, expanded content sections, and no escaped rich-text tags.
4. Confirm local image assets under `/images/services/` return `image/webp` with 200 responses on the deployed frontend.

After Astro rendering changes:

1. Run `npm run build` in `astro/`.
2. Verify pages that use the changed dynamic-zone component.
3. Confirm metadata, canonical URLs, structured data, sitemap, robots.txt, and image URLs still render correctly.

## Docs Refresh Rule

Update docs and `docs/project-context/` when changes affect:

- setup commands,
- Strapi content types/components,
- Astro route structure,
- dynamic-zone rendering,
- contact form flow,
- deployment/build process,
- SEO or metadata behavior.
