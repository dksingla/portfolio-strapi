# Project Context - Portfolio Strapi

## Repo

- GitHub: `dksingla/portfolio-strapi`
- Default branch: `main`
- Indexed commit: `99aec524eda217e38ca67e81620cf55c25a56a90`
- Purpose: CMS-backed portfolio website using Strapi and Astro.

## Fast Orientation

- Strapi app: `strapi/`
- Astro app: `astro/`
- Astro routes: `astro/src/pages/`
- Dynamic-zone components: `astro/src/components/dynamic-zone/`
- Sitemap route: `astro/src/pages/sitemap.xml.ts`
- Robots file: `astro/public/robots.txt`
- Strapi content types: `strapi/src/api/*/content-types/*/schema.json`
- Strapi components: `strapi/src/components/`
- Strapi population middleware: `strapi/src/middlewares/deepPopulate.ts`
- Contact API route: `astro/src/pages/api/recaptchaSubmit.ts`
- Public-content builds can omit `STRAPI_API_TOKEN`; `astro/src/lib/strapi.ts` only sends Authorization when the token exists.
- SEO metadata flows through `astro/src/lib/metadata.ts` into `astro/src/layouts/BaseLayout.astro`, including canonical URLs and Strapi structured data.
- `sitemap.xml` includes core routes, CMS pages, blog posts, and portfolio case studies.
- Service pages use `dynamic-zone.service-page`, rendered by `astro/src/components/dynamic-zone/ServicePage.astro`, with optional `eyebrow`, `imageUrl`, `imageAlt`, and `imageCaption` fields.
- Service-page local images live under `astro/public/images/services/` as responsive WebP variants and are referenced from Strapi content by `/images/services/...` URLs.
- Public page copy, SEO content, navigation, footer links, service CTAs, and blog publication state are maintained in Strapi. Use Strapi MCP or the Strapi admin for content changes; keep Astro focused on rendering CMS data.

## Docs

- `README.md` - setup and repo overview.
- `docs/architecture.md` - app structure, runtime flow, and coupling.
- `docs/runbook.md` - setup, build, and verification notes.

## Commands

```bash
yarn install
yarn dev
yarn seed
yarn export
yarn check:format
```

```bash
cd astro
npm run dev
npm run build
```

```bash
cd strapi
npm run develop
npm run build
```

## Context Notes

- Load this project context first for fresh portfolio project requests.
- Inspect exact Strapi schemas and Astro components before answering code-sensitive questions.
- Keep docs updated when Strapi schemas, dynamic-zone components, route structure, contact flow, metadata, or build/deploy commands change.
- Root scripts may still use legacy `next` naming even though the active frontend is Astro.
