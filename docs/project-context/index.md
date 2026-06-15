# Project Context - Portfolio Strapi

## Repo

- GitHub: `dksingla/portfolio-strapi`
- Default branch: `main`
- Indexed commit: `f8f76f8c4bc0deb5bf62d2cdb964d6746bcae83e`
- Purpose: CMS-backed portfolio website using Strapi and Astro.

## Fast Orientation

- Strapi app: `strapi/`
- Astro app: `astro/`
- Astro routes: `astro/src/pages/`
- Dynamic-zone components: `astro/src/components/dynamic-zone/`
- Strapi content types: `strapi/src/api/*/content-types/*/schema.json`
- Strapi components: `strapi/src/components/`
- Strapi population middleware: `strapi/src/middlewares/deepPopulate.ts`
- Contact API route: `astro/src/pages/api/recaptchaSubmit.ts`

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
