# Ideation Architect — Website & CMS

Marketing and lead-generation website for **Ideation Architect** (architecture and design, Bhopal), built by Midgrow.

- **Framework:** Next.js 16 (App Router, React Server Components, Cache Components)
- **CMS:** Sanity 6 (Studio embedded at `/studio`)
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript (strict)
- **Hosting:** Vercel

Project status, decisions and open issues live in [`docs/`](docs/). Start with [docs/PROGRESS.md](docs/PROGRESS.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Requirements

- Node.js **22.12 or newer**. 22.20+ is recommended: one Sanity CLI sub-dependency asks for it (see docs/ISSUES.md I-022).
- npm 10+

## Getting started

```bash
npm install
cp .env.example .env.local   # all values are optional for local development
npm run dev                  # http://localhost:3000
```

**No accounts are needed to run the site locally.** While `NEXT_PUBLIC_SANITY_PROJECT_ID` is empty, the site runs on the bundled demo dataset (`sanity/seed/demo-content.ts`). It uses the same GROQ queries as production, run in memory. Production builds refuse to run without a real Sanity project.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint (Next.js core-web-vitals, TypeScript, jsx-a11y) |
| `npm run test` | Unit tests (Vitest) |
| `npm run test:e2e` | Builds, starts the production server on port 3100, runs Playwright (mobile + desktop) |
| `npm run check` | typecheck + lint + unit tests |

First-time e2e setup: `npx playwright install chromium`.

## Project structure

```
docs/            Architecture, decisions, progress, issues, content requirements
sanity/          Studio schemas, desk structure, demo/seed content
src/app/         Routes: (site) public pages, /studio, /api, robots
src/lib/         env, data layer (sanity/, content/), SEO, enquiry, CRM, email
src/components/  UI, layout, sections, forms (from Phase 2)
tests/           unit/ (Vitest) and e2e/ (Playwright)
```

Full details: [docs/ARCHITECTURE.md §3](docs/ARCHITECTURE.md#3-folder-structure).

## Environment variables

Every variable is listed and explained in [`.env.example`](.env.example). Real values are set in Vercel per environment; never commit them.

**Search indexing** stays off unless `NEXT_PUBLIC_SITE_INDEXABLE=true` **and** the deployment is Vercel production. Previews and the demo-content period are therefore always `noindex`.

## Deployment

Vercel, from GitHub: `main` deploys to production and other branches get preview deployments. Step-by-step instructions are in `docs/DEPLOYMENT.md` (written in Phase 10).
