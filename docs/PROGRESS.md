# Progress Log

## 2026-12-02 — Seven homepage changes (requested), mobile first

1. Hero in 16:9 (desktop: whole hero; phones: photo, text below), no overflow at 8 sizes.
2. About-the-studio statement in a framed panel with sine-wave contour lines and a button.
3. Projects get a videos list; Recent work shows reels in a swipe row that play in a modal; project pages list their videos. Sample video: Blender Foundation’s Big Buck Bunny (open licence), for testing only.
4. Services as framed image tiles with drawing-sheet crop marks (grid; swipe row on phones).
5. Why-choose-us rebuilt as a blueprint sheet with icons and dimension lines.
6. Journal → Articles everywhere; article images 4:5 (cards, article page, inline images).
7. Compact footer: under 40% of the screen at every size.
- Also: swapped the demo article photo that showed another firm’s logo; scroll padding on swipe rows.
- Verified: unit 141/141, e2e 164 passed / 58 skipped by design (incl. new size checks at 8 screen sizes), build. Instagram/Vimeo/mp4 playback not browser-tested (I-029).

## 2026-11-26 — Homepage restructure and new typeface (requested)

- Researched homepage structure of leading Indian practices (readable: Studio Lotus, Morphogenesis, Archohm; partial or unreadable: Sanjay Puri, Abin, DCOOP, Studio Mumbai, Spasm, C.P. Kumar, Hiren Patel). Font names could not be read from any site.
- New homepage order (D-050): full-screen image hero with headline over the photo → statement → projects → services (dark) → why families choose us (new, draft copy) → process → FAQ → journal → terracotta contact band.
- Typeface: three options rendered on the hero; switched site-wide to Archivo (D-051).
- Hero text over the photo checked by eye on phone and desktop (automated contrast tools cannot judge text over images); shading strengthened on phones.
- Verified: unit 129/129, e2e 142 passed / 50 skipped by design, 0 axe violations, build.

## 2026-11-26 — Homepage refinement (requested)

- Analysed the homepage with measurements (band contrast 1.13:1, accent usage, heading weights), then redesigned it: editorial hero with terracotta emphasis, statement band, dark services band with large rows, lead-image project layout, terracotta numerals in the process, terracotta closing band. Shared components changed, so About, Services and every page's closing band follow suit.
- Visual review fixes: hero letter-spacing too tight, a service title wrapping, faint outline buttons on terracotta.
- Verified: unit 129/129 (5 new contrast pairs), e2e 142 passed / 50 skipped by design, 0 axe violations, production build.

## 2026-11-25 — Phase 2B.3: remaining page templates

**Completed**
- **Pages:** /services, /projects (filter), /projects/[slug] (facts, story, gallery with lightbox, video, related), /about, /blog (filter), /blog/[slug], /contact (form layout), /privacy-policy, 404 with full header and footer, placeholder icon.
- **Content:** index pages, About, Privacy outline, four project stories and galleries, three article bodies.
- **Data layer:** queries, types and content functions for pages, projects and articles; slug checks; validated YouTube/Instagram URLs; safe link schemes in rich text.

**Found and fixed**
- Contact form lost early input on slow phones because it was swapped after load (D-045).
- A form action would have cleared the visitor's answers after submit → submit handler.
- Contact details list was nested incorrectly for screen readers (axe).
- Visual: lone fourth project, repeated cover in gallery, long About breadcrumb, third-party logo on About, duplicate service name beside articles.
- Corrected two demo alt texts, and the photo-licence notes, which had overstated what was verified (I-020).

**Verified**
- typecheck, lint: pass. Unit **124/124**. E2E **142 passed**, 50 skipped by design, production build.
- Crawl: all 20 pages reachable from the homepage, no broken internal links, no duplicate titles.
- Zero axe WCAG 2.2 AA violations and no console errors on all templates; no overflow at 360/768/1440.
- Gallery keyboard and focus, filters with and without JavaScript, real 404s, service pre-selection, early-input test.

**Not done / not tested:** form sends nothing (Phase 6); VideoEmbed not browser-tested (I-029); seed/launch scripts not written (I-028).

## 2026-11-21 — Phase 2B.1 + 2B.2: UX plan and pilot pages

**Plan change (agreed):** UI/UX is built before Sanity (D-036). Pages read Sanity-shaped demo documents through the real GROQ queries, so this data layer is production code.

**Completed**
- **`docs/UX_PLAN.md`:** audience questions, goals, journeys A–C, global patterns (incl. the new mobile quick-contact bar), section-by-section blueprints for all templates, content style rules.
- **Demo content as Sanity documents** (`sanity/seed/demo-content.ts` + `helpers.ts`):
  - site settings (nav, CTA, footer, placeholder contact details)
  - homepage with 8 page-builder sections
  - 6 services with full draft copy (overview with question heading, at-a-glance, deliverables, benefits, process, FAQs, SEO)
  - 4 fictional projects and 3 fictional articles (`demo-` IDs)
  - taxonomy
  - 12 demo photos
- **Production data layer:**
  - GROQ queries for the site layout, homepage (each section resolved: services, featured projects, latest articles), service by slug (related projects via `references()`, other services) and service slugs
  - result types, mappers, and content functions with per-type cache tags
- **Components:**
  - layout: Breadcrumbs, MobileContactBar
  - sections: SectionRenderer (auto-alternating tones), ImageText, ProcessSteps, FaqSection (native `<details>`), CtaBand, card-grid sections
  - cards: ArticleCard
  - rich text: RichText (Portable Text)
  - service template parts: ServiceHero, ServiceOverview (sticky at-a-glance), ServiceIncluded, OtherServices
- **Routes:**
  - `/`, built entirely from the CMS `home` document
  - `/services/[slug]`, one reusable template, all 6 prerendered
  - a site-level 404 inside the layout
  - the site layout now loads header, footer and contact bar from the CMS

**Problems found by tests and fixed**
- `usePathname` in the nav broke dynamic service routes under Cache Components → Suspense boundary with a static fallback; the mobile menu no longer reads the URL (D-039).
- Unknown slugs returned **200 (soft 404)** under Partial Prefetching → `ensureStatic = 'navigation'` on the site layout gives real 404s and enforces fully static pages at build (D-037).

**Visual review fixes**
- A project photo showed a swimming pool in the tall crop → that project now uses a different photo and is renamed.
- The approach image was too tall → 5:4 on desktop.
- The same photo appeared twice on the homepage → swapped.
- The CTA band's "Call" button wrapped alone → buttons now in a 2-column grid.

**Verified (evidence)**
- typecheck, lint: pass. Unit tests **100/100** (+9: every production query against the demo documents, including draft exclusion, related-by-reference, 404 for unknown slugs, demo-ID rules).
- E2E **76/76 pass**; 22 skipped by design (phone-only / desktop-only):
  - homepage sections in CMS order
  - one LCP image
  - FAQ keyboard toggle
  - all 6 service pages render the full template, the enquiry link pre-selects the service, the WhatsApp message names it
  - unknown service returns a real 404 with the site chrome
  - quick-contact bar on phones only
  - zero axe WCAG 2.2 AA violations on the homepage and a service page
  - no horizontal overflow at 5 widths
  - zero console errors (clean browser)
- Production build: pass under the strict `ensureStatic` validation.

**Awaiting:** review of the pilot pages and UX plan before building the remaining templates (2B.3).

## 2026-11-21 — Phase 2: Design system

**Completed**
- **Direction tested before coding:**
  - Rendered three font pairings on the draft palette; picked Fraunces + Instrument Sans (D-027).
  - Computed WCAG contrast for every colour pairing and adjusted the input-border and placeholder tokens to pass.
- **Demo photography:** checked 40 photos on Unsplash's free-licence CDN, reviewed them visually on a contact sheet and selected 8 that suit a Bhopal residential audience. Recorded in `docs/DEMO_CONTENT.md`. Unsplash's website bot check was not bypassed (I-020).
- **Tokens** (`src/styles/globals.css`): colours (default palette removed), fluid type scale as `type-*` utilities, container widths, section spacing, radius, easing, focus ring, reduced motion, modal scroll lock.
- **Fonts** (`src/app/fonts.ts`): self-hosted via next/font.
- **Components:**
  - layout and type: Container, Section, Heading/Eyebrow/Lead
  - actions: Button/ButtonLink (5 variants), TextLink, Badge, Icon (project-drawn set)
  - brand and site chrome: Wordmark (placeholder logo), Header + NavLinks + MobileNav (`<dialog>`), Footer, SkipLink
  - page building blocks: Hero, SectionIntro, ServiceCard, ProjectCard
  - forms: TextField, TextAreaField, SelectField
  - media: SiteImage
- **Helpers:** global image loader (CDN resizing, D-031), contact-link builders (`tel:`, `wa.me`, `mailto:`), `cn`, cached `getCurrentYear` for the footer under Cache Components.
- **Review route:** `/design-system` (noindex; 404 on production) composes every component with sample content.
- **Docs:** `docs/DESIGN_SYSTEM.md`, `docs/DEMO_CONTENT.md`.

**Visual review (screenshots at 360–1920px) and fixes made**
- Footer contact column wrapped at desktop because the column spans totalled 13 of 12 → fixed.
- Desktop hero was unbalanced (four-line headline, empty block above the image) → text column widened, image now stretches to the text height, display size capped at 80px.
- Mobile menu: WhatsApp/Call sat below the fold → moved above the services list; an e2e test now asserts they are in the viewport.
- axe flagged WCAG 2.5.3 (logo link's name didn't contain its visible text) → fixed in the wordmark.

**Verified (evidence)**
- typecheck: pass; lint (incl. jsx-a11y recommended): pass.
- Unit tests: **91/91 pass** (+41 this phase):
  - 23 contrast requirements read from the real CSS tokens
  - image loader
  - phone / WhatsApp / mailto builders
  - nav active state
- E2E: **32/32 pass**; 10 skipped by design (phone-only and desktop-only cases):
  - no horizontal overflow at 8 widths
  - zero axe WCAG 2.2 AA violations
  - skip link first
  - exactly one high-priority (LCP) image, the rest lazy
  - mobile menu: modal, focus trapped, Escape closes and restores focus, contact actions visible
  - plus all Phase 1 foundation tests
- Production build: pass; `/design-system` prerendered static.

**Hydration error reported in local dev (2026-11-21) — investigated**
- Cause: a browser **SEO extension** in the developer's Chrome profile injects `#rcr-wrapper` / `#rcr-anchor` elements before React hydrates. Not from project code (no match in `src/`).
- Evidence: the same pages loaded in a clean Playwright browser against the same dev server show **no console or hydration errors**.
- Guard added: e2e test `<path> hydrates with no console errors` for `/` and `/design-system` on the production build. It immediately surfaced 5 expected `?_rsc=` prefetch 404s for nav pages not built yet; these are allow-listed temporarily (I-026).
- E2E total now **36/36 pass**.
- Advice for local review: use an Incognito/Guest window, or disable SEO extensions on `localhost`.

**Awaiting:** visual approval of the design direction (fonts, palette, components) before applying it to all pages.

**Next:** Phase 3, Sanity CMS (schemas, Studio structure, demo content, typed queries).

## 2026-11-21 — Phase 1: Foundation implemented (architecture approved)

**Completed**
- **Project setup:** `package.json` with exact versions (Next 16.4.6, React 19.3.1, Sanity 6.24.0, next-sanity 13.5.1, Tailwind 4.3.5, Zod 4.6.7, groq-js 2.0.3, TypeScript 5.9.3, ESLint 9.39.5, Vitest 5.1.1, Playwright 1.65.1), `.gitignore`, `README.md`, Git repository initialised (no commits yet).
- **Config:**
  - `next.config.ts`: Cache Components + Partial Prefetching, `content` cache profile, Sanity/demo image hosts, security headers, `X-Robots-Tag` while not indexable, production config guard.
  - `tsconfig.json`: strict, `noUncheckedIndexedAccess`.
  - `eslint.config.mjs`: Next core-web-vitals + TypeScript + full jsx-a11y recommended.
  - `postcss.config.mjs`: Tailwind 4.
- **Environment:** Zod-validated public/server env modules. Errors name the variable but never echo values. The production build guard is in `src/lib/env/production.ts`.
- **Indexing gate:** `src/lib/indexing.ts`, applied through root metadata, `X-Robots-Tag` and `robots.txt`.
- **Data layer:**
  - `sanityFetch` (`'use cache'` + per-type `cacheTag` + `cacheLife('content')` + draft-mode perspective).
  - Sanity client.
  - Local demo mode via groq-js (same GROQ queries).
  - Cache-tag registry, queries file, first content function (`getSiteIdentity`).
- **Routes:** foundation homepage (reads from the data layer), root 404, site error boundary, `robots.txt`, `/api/revalidate` (signed webhook), `/api/draft-mode/enable|disable`, embedded Studio at `/studio` (shows a setup notice until the project exists).
- **Sanity:** `sanity.config.ts`, `sanity.cli.ts`, empty schema registry, demo seed file (site identity only).
- **Docs:** `README.md`, `docs/SANITY_SETUP.md` (project creation, env, CORS, webhook).

**Verified (evidence)**
- `npm run typecheck`: pass. `npm run lint`: pass.
- `npm run test`: **50/50 unit tests pass**:
  - env parsing and secret-safe errors
  - production guard
  - indexing gate matrix
  - canonical URL builder
  - placeholder detection
  - webhook handler with real Sanity signatures (no secret → 500, unsigned → 401, wrong secret → 401, valid → revalidates `type:<_type>`, unknown type ignored, missing `_type` → 400)
  - groq-js demo queries incl. drafts exclusion
  - cache tags
- `npm run build`: pass. `/` prerendered static with 1h revalidate / 30d expire; `/studio` builds as a partial prerender under Cache Components (I-017, build-level).
- `npm run test:e2e`: **16/16 pass** (8 checks × mobile Pixel 7 + desktop Chrome) against the production server:
  - homepage content from the data layer, `lang="en-IN"`
  - noindex meta + `X-Robots-Tag` + robots.txt `Disallow: /`
  - security headers, no `X-Powered-By`
  - real 404
  - unsigned webhook → 401; signed webhook → 200 and `type:siteSettings` revalidated on the running server
  - draft mode → 501 without config
  - `/studio` setup notice with noindex
- `VERCEL_ENV=production npm run build` without site URL or Sanity project → **build fails** with both problems listed (expected).

**Findings during implementation**
- ESLint 10 is blocked by peer ranges of Next's bundled plugins, so ESLint 9 stays (D-020, I-023).
- `npm audit`: the high findings (Sanity CLI tooling) were fixed with same-major overrides (D-023). 15 moderate findings from one `minimatch` advisory remain in CLI tooling (I-021).
- A Sanity CLI sub-dependency wants Node ≥ 22.20; local Node is 22.17 (I-022, warning only).
- Two bugs in my own first test draft were caught and fixed: an un-awaited async signature helper, and a default parameter masking `undefined`. Neither was a bug in the application.

**Not done yet (by design)**
- No visual design (Phase 2), no content schemas (Phase 3), no pages beyond the foundation page (Phases 4–5), no forms or integrations (Phase 6), no sitemap, llms.txt, metadata builder, schema markup or analytics (Phase 7).

**Next:** Phase 2, design system (awaiting go-ahead).

## 2026-11-21 — Phase 1: Technical architecture

**Completed**
- Recorded client/Midgrow answers as decisions C-001 to C-013 (DECISIONS.md).
- Verified version-specific facts from the published package sources (bundled Next.js 16.4.6 docs and next-sanity 13.5.1 type definitions), because several documentation websites could not be fetched:
  - Next 16: `revalidateTag(tag, profile)` requires a second argument; `updateTag` is Server-Actions only; `middleware` → `proxy` (Node runtime only); `next lint` removed; `cacheComponents` is opt-in now and default in the next major; under Cache Components an empty `generateStaticParams` errors and `dynamicParams` is unsupported; draft mode re-executes cached functions; `images.qualities` default is `[75]`.
  - next-sanity 13.5.1: `parseBody` from `next-sanity/webhook` verifies webhook signatures; `next-sanity/image` exists (alpha); peers: next ^16, react ^19.2.3, sanity ^5.29 || ^6, styled-components ^6.1.
  - Zoho CRM API limits page: Free edition 5,000 credits / 24 h, 5 concurrent calls, max 100 records per insert/upsert.
- Read Leads field metadata (read-only) from Midgrow's own Zoho CRM org (Free edition, India DC) through the connected Zoho tool: `Last_Name` is the only system-mandatory field; `Mobile` is in use and `Phone` is not; `Lead_Source` is a picklist. **This is not the client's org.** The client's org will be checked in Phase 6.
- Confirmed the Sanity CLI is not logged in on this machine, so no Sanity project can be created yet. The architecture includes a local demo mode (D-011) so development is not blocked.
- Wrote `docs/ARCHITECTURE.md` (folder structure, routes, rendering/caching, Sanity model, demo system, data layer, lead pipeline, Zoho mapping, SEO/AEO/GEO, analytics, env vars, deployment, testing).
- Wrote `.env.example` with all variables as placeholders.
- Updated DECISIONS, ISSUES, CONTENT_REQUIREMENTS, PROJECT_PLAN.

**Waiting on**
- Approval of the Phase 1 architecture before implementation (Phase 2: design system).

## 2026-11-20 — Phase 0: Project discovery

**Completed**
- Inspected the project folder (empty, not a Git repository) and the client folder (logo PNG, 2-page brand & market research report).
- Checked the toolchain: Node 22.17.0, npm 10.9.2, Git 2.56.
- Checked current stable package versions on npm.
- Created the tracking docs.
