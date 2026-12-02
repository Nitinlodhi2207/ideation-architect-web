# Project Plan — Ideation Architect Website

Owner: Midgrow · Client: Ideation Architect (Bhopal) · Principal Architect: Sahid Khan

Each phase is completed, checked and documented before the next begins. Phase transitions need client/Midgrow approval.

| Phase | Name | Status | Gate to exit |
|---|---|---|---|
| 0 | Project discovery | **Complete** (2026-11-20) | Discovery report delivered, questions answered 2026-11-21 |
| 1 | Technical architecture | **Complete** (approved + foundation implemented 2026-11-21) | Architecture approved; foundation passes typecheck, lint, 50 unit + 16 e2e tests, production build |
| 2 | Design system | **Complete** (2026-11-21); visual sign-off moves to the 2B pilot pages | Tokens + representative components (`/design-system`, docs/DESIGN_SYSTEM.md) |
| 2B | UX & page UI *(added 2026-11-21, D-036)* | **2B.1–2B.3 complete (2026-11-25) — all pages awaiting UI sign-off** | 2B.1 UX plan → 2B.2 pilot pages (Homepage + Service template) reviewed → 2B.3 all remaining templates, visually signed off |
| 3 | Sanity CMS | Not started | Studio schemas modelled on the finished pages' documents; demo content seeded; editor can create/publish service, project, article |
| 4 | Core website wiring | Not started | Pages read from Sanity (not demo data); metadata per page; verified on mobile + desktop |
| 5 | Dynamic content | Not started | Publish → appears on site + sitemap without redeploy (tested) |
| 6 | Lead generation | Not started | Enquiry → email delivered + Zoho record created (tested with real creds) |
| 7 | SEO, AEO, GEO, analytics | Not started | Metadata, schema, sitemap, robots, llms.txt validated; GTM events verified |
| 8 | Performance & accessibility | Not started | Lighthouse + manual a11y review, issues fixed |
| 9 | Final QA | Not started | Journeys A–E pass, issue report, no critical/high open |
| 10 | Production deployment | Not started | Live on Vercel + domain, launch checklist complete |

## Technology

See [ARCHITECTURE.md §2](ARCHITECTURE.md#2-stack-and-versions) for the full stack and versions.

## Work that runs ahead of client inputs

Because of C-001/C-002 (placeholders and demo content), Phases 2–5 can be built completely now, in local demo mode. What stays blocked until Midgrow provides accounts/assets:
- Live Sanity project (seed + webhook tests): needs a Sanity project in the client's name
- Live lead delivery tests (Phase 6): need SMTP + Zoho credentials
- Analytics verification (Phase 7): needs a GTM container + GA4 property
- Production deployment (Phase 10): needs GitHub, Vercel, domain DNS, final logo, real business details, real projects
