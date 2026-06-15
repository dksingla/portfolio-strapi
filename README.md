# Portfolio Strapi

Content-managed portfolio site for Deepak's public website.

This repository contains two apps:

- `strapi/` - Strapi 5 CMS, content types, dynamic-zone schemas, contact form API, and seed/export data.
- `astro/` - Astro frontend that renders public pages, blog posts, portfolio pages, dynamic-zone sections, and contact forms from Strapi content.

## Repository Layout

```text
.
├── astro/                  # Astro frontend
├── strapi/                 # Strapi CMS
├── scripts/copy-env.mts    # helper used by setup scripts
├── package.json            # workspace-level setup/dev helpers
└── docs/                   # project docs and context
```

## Local Setup

Install from the repository root:

```bash
yarn install
```

Prepare environment files:

```bash
yarn setup:strapi
yarn setup:next
```

Note: `setup:next` is a legacy script name. It currently targets `astro/`.

Start both apps from the root:

```bash
yarn dev
```

Or run them separately:

```bash
cd strapi
npm run develop
```

```bash
cd astro
npm run dev
```

Default local services:

- Strapi: `http://localhost:1337`
- Astro: `http://localhost:4321`

## Useful Commands

Root:

```bash
yarn dev
yarn seed
yarn export
yarn check:format
yarn fix:format
```

Astro:

```bash
cd astro
npm run dev
npm run build
npm run preview
```

Strapi:

```bash
cd strapi
npm run develop
npm run build
npm run start
npm run seed
```

## Documentation

- `docs/architecture.md` - app structure and data flow.
- `docs/runbook.md` - local development, verification, and deployment notes.
- `docs/project-context/index.md` - compact project context for agent/project-channel use.
- `docs/project-context/refresh-state.json` - last indexed branch and commit metadata.

## Notes

- The root `package.json` still contains a few legacy `next` naming references from the original LaunchPad template. The active frontend directory is `astro/`.
- Keep Strapi schema changes and Astro rendering changes documented together; many frontend routes depend directly on Strapi content types and dynamic-zone components.
