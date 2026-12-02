# Technical Architecture — Ideation Architect Website

Status: **Accepted 2026-11-21; foundation implemented** · Last updated: 2026-11-21

This document is the build reference for Phases 2–10. Decisions and their reasons are logged in [DECISIONS.md](DECISIONS.md).

---

## 1. Constraints and inputs

From the master brief, plus answers received 2026-11-21:

| Topic | Decision |
|---|---|
| Missing business data and credentials | Use **clearly marked placeholders** everywhere. Midgrow fills real values later through Sanity (content) and environment variables (credentials). |
| Projects / case studies | Build **demo projects**. They must be easy to identify and delete in bulk (see §6.5). |
| Images | Publicly available, licence-cleared photos (Unsplash licence) until real assets arrive. Sources are logged in `docs/DEMO_CONTENT.md` (created in Phase 3). |
| Visual direction | **Warm premium** palette from the brief (beige, off-white, earthy neutrals, dark type). The current logo's blue/orange is **not** used. |
| Logo | Placeholder wordmark until Midgrow delivers the final logo; then it is swapped in from Sanity. |
| Services | Fully CMS-managed: add, edit, delete, reorder. Built from reusable components. |
| Leads | Every lead is **emailed** and **stored directly in Zoho CRM** (Free edition, default settings). |
| Accounts | All accounts are in the client's name, arranged by Midgrow. Until then: placeholders. |
| Domain | The new site replaces the current domain. Migrating the old site's search rankings is low priority (no URL audit), but the redirect system is still built. |
| Tone | Premium, speaking directly to Bhopal residential homeowners. |
| Ownership | Claude Code builds everything. No split with other tools. |

---

## 2. Stack and versions

Versions verified on npm on 2026-11-21. Exact versions are pinned in `package.json` when installed in Phase 2/3 and re-checked at that time.

| Layer | Package | Version line | Notes |
|---|---|---|---|
| Runtime | Node.js | 22 LTS (`engines`) | Next 16 requires ≥ 20.9 |
| Framework | `next` | 16.4.x | App Router, Turbopack default, **Cache Components enabled** |
| UI | `react`, `react-dom` | 19.x | Server Components by default |
| Language | `typescript` | 5.9.x | 7.0 deliberately avoided (D-004). Next 16 minimum is 5.1 |
| Styling | `tailwindcss`, `@tailwindcss/postcss` | 4.3.x | CSS-first `@theme` tokens |
| CMS | `sanity`, `next-sanity`, `@sanity/image-url`, `@sanity/vision` | 6.24.x / 13.5.x / 2.2.x | Studio embedded at `/studio`. `styled-components` is a Studio peer dependency |
| Queries | `groq` / `defineQuery`, Sanity TypeGen | — | Typed query results |
| Local demo runtime | `groq-js` | 2.x | Runs the **same** GROQ queries against the bundled demo dataset when no Sanity project is configured (§7.3) |
| Validation | `zod` | 4.x | One schema shared by client and server |
| Email | `nodemailer` | 10.x | Any SMTP provider (Gmail first) |
| CRM | Zoho CRM REST API v8 | — | Plain `fetch`, no SDK |
| Spam / rate limit | Cloudflare Turnstile (optional), `@upstash/ratelimit` + `@upstash/redis` (optional, free tier) | — | Both are env-gated. Fallbacks in §8.3 |
| Analytics | `@next/third-parties` (GTM) | 16.4.x | GA4 is configured **inside** GTM |
| Lint | `eslint` 9.x + `eslint-config-next` 16.4.x (flat config) | — | ESLint 10 deferred until plugins support it; `next lint` was removed in 16 |
| Tests | `vitest`, `@playwright/test`, `@axe-core/playwright`, `linkinator`, `@lhci/cli` | — | §13 |

Package manager: **npm** (installed: 10.9.2).

---

## 3. Folder structure

```
ideation-architect-website/
├─ docs/                          # Project docs and tracking (this folder)
├─ public/                        # Static files (favicons until the logo exists)
├─ sanity/                        # Everything Studio-side
│  ├─ schemaTypes/
│  │  ├─ documents/               # siteSettings, home, page, service, project, article, author,
│  │  │                           # projectCategory, blogCategory, location, redirect
│  │  ├─ objects/                 # seo, imageWithAlt, link, cta, faqItem, processStep, benefit,
│  │  │                           # projectSpecs, portableText
│  │  ├─ sections/                # Page-builder blocks (§6.3)
│  │  └─ index.ts
│  ├─ lib/                        # Shared field helpers (slug, seo group, validations)
│  ├─ structure.ts                # Studio desk structure (singletons, grouped lists)
│  ├─ badges.ts                   # "DEMO" document badge
│  └─ seed/
│     ├─ demo-content.ts          # Single source of demo documents (typed)
│     └─ images.ts                # Public image sources and licence records
├─ scripts/                       # seed-demo, remove-demo, check-launch, zoho-check, smoke tests
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               # Root: <html>, fonts, base metadata
│  │  ├─ (site)/                  # Public website (header, footer, analytics)
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx              # /
│  │  │  ├─ [slug]/page.tsx       # /about, /privacy-policy, future CMS pages
│  │  │  ├─ services/page.tsx
│  │  │  ├─ services/[slug]/page.tsx
│  │  │  ├─ projects/page.tsx
│  │  │  ├─ projects/[slug]/page.tsx
│  │  │  ├─ blog/page.tsx
│  │  │  ├─ blog/[slug]/page.tsx
│  │  │  ├─ contact/page.tsx
│  │  │  ├─ not-found.tsx
│  │  │  └─ error.tsx
│  │  ├─ studio/[[...tool]]/      # Embedded Sanity Studio (noindex)
│  │  ├─ api/
│  │  │  ├─ revalidate/route.ts   # Signed Sanity webhook → revalidateTag
│  │  │  └─ draft-mode/{enable,disable}/route.ts
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ llms.txt/route.ts
│  ├─ components/
│  │  ├─ ui/                      # Primitives: Button, Container, Heading, Field, Badge…
│  │  ├─ layout/                  # Header, MobileNav, Footer, Breadcrumbs
│  │  ├─ media/                   # SiteImage (the only image component), Gallery, VideoEmbed
│  │  ├─ sections/                # Renderers for each page-builder block + SectionRenderer
│  │  ├─ cards/                   # ServiceCard, ProjectCard, ArticleCard
│  │  ├─ forms/                   # ContactForm, ProjectEnquiryForm, shared field components
│  │  ├─ portable-text/           # PortableText components map
│  │  └─ analytics/               # GTM loader, click listener, view tracker
│  ├─ lib/
│  │  ├─ env.ts                   # Typed, validated env access (server/public split)
│  │  ├─ site.ts                  # SITE_URL, isIndexable(), route helpers
│  │  ├─ sanity/                  # client, fetch helper (cache tags), queries.ts, image helpers
│  │  ├─ content/                 # getHome(), getService(slug)… (the only data entry points)
│  │  ├─ seo/                     # metadata.ts, jsonld.ts, breadcrumbs.ts
│  │  ├─ enquiry/                 # schema.ts, spam.ts, rate-limit.ts, process.ts, actions.ts
│  │  ├─ crm/zoho/                # auth.ts, client.ts, mapping.ts, config.ts
│  │  ├─ email/                   # transport.ts, templates/
│  │  └─ analytics/               # event names + typed push helper
│  ├─ styles/globals.css          # Tailwind import + @theme design tokens
│  └─ types/                      # Sanity TypeGen output and shared types
├─ tests/
│  ├─ unit/                       # Vitest
│  └─ e2e/                        # Playwright
├─ sanity.config.ts
├─ sanity.cli.ts
├─ next.config.ts
├─ .env.example
└─ README.md
```

Rules: pages stay thin and read data only through `src/lib/content/*`. Business logic (enquiry, CRM, email, SEO) lives in `src/lib`, never in components. There is one image component (`SiteImage`) and one metadata builder.

---

## 4. Route map

| Route | Content source | Rendering | Notes |
|---|---|---|---|
| `/` | `home` singleton + services + featured projects + latest articles | Prerendered, cached | Hero image is the LCP image (`priority`) |
| `/about` | `page` (slug `about`) | Prerendered via `[slug]` | |
| `/services` | `service` collection | Prerendered | Order = `displayOrder` |
| `/services/[slug]` | `service` + projects that reference it | `generateStaticParams` | Unknown slug → `notFound()` |
| `/projects` | `project` collection + categories | Prerendered | Category filter is client-side over a fully rendered list (works without JS) |
| `/projects/[slug]` | `project` | `generateStaticParams` | Gallery and optional video |
| `/blog` | `article` collection | Prerendered | `/blog/page/[n]` added only when >24 articles |
| `/blog/[slug]` | `article` + related | `generateStaticParams` | |
| `/contact` | `siteSettings` | Prerendered shell + client form | Server Action submit |
| `/[slug]` | `page` | `generateStaticParams` | Privacy policy, future landing/location pages. Reserved slugs blocked in Studio |
| `/studio/*` | — | Client-side Studio | `noindex`, disallowed in robots |
| `/api/revalidate` | — | Route Handler (POST) | Signature-verified |
| `/api/draft-mode/*` | — | Route Handlers | Sanity-verified preview secret |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Sanity | Cached, tagged | §9 |

Category archive pages (`/blog/category/x`) and city pages are **not** built at launch, to avoid thin pages. The `location` type (§6.2) makes them possible later.

---

## 5. Rendering and caching

**Model: Next.js 16 Cache Components** (`cacheComponents: true`, `partialPrefetching: true`). Next.js docs state these become the default in the next major version, so starting here avoids a forced migration (D-009).

- Every content function in `src/lib/content/` is a `'use cache'` function with `cacheTag(...)` and a `cacheLife` profile.
- **Tags are per document type** (`type:service`, `type:project`, `type:article`, `type:page`, `type:home`, `type:siteSettings`, `type:author`, `type:category`, `type:location`). A query tags **every type it reads**. For example, a service page tags `type:service` and `type:project`. The content set is small, so coarse tags give reliable freshness with no risk of missing a dependency.
- **On publish:** a Sanity GROQ webhook (filter: published documents only) POSTs to `/api/revalidate`. The handler verifies the signature with `parseBody` from `next-sanity/webhook` and secret `SANITY_REVALIDATE_SECRET`, then calls `revalidateTag('type:<_type>', { expire: 0 })`. With `expire: 0` the **next request gets fresh content**, with no stale window. Bad or missing signature → 401. Nothing is revalidated without a valid signature.
- **Safety net:** a custom `cacheLife` profile `content` revalidates hourly. A missed webhook therefore self-heals within the hour.
- **Draft mode:** cached functions re-run on every request when draft mode is on (documented Next 16 behaviour). The fetch helper reads `draftMode().isEnabled` and switches to the `drafts` perspective with the server-only read token. The Visual Editing overlay loads **only in draft mode**, so public pages ship no extra JavaScript.
- **Dynamic routes:** `generateStaticParams` returns all published slugs. Under Cache Components an **empty array fails the build**. If a collection is empty, the helper returns a single reserved placeholder slug that resolves to `notFound()`. A build test with an empty blog verifies this in Phase 5 (ISSUES I-016).
- **Static guarantee:** the public layout exports `ensureStatic = 'navigation'` (D-037). Every public page must render fully from cached data. A slug not known at build time waits for its complete render, so `notFound()` returns a real 404, and the build fails if a page introduces request-time work.
- **URL-reading client components** (`usePathname`) sit inside `<Suspense>` with a static fallback (D-039).
- **Client components** only for: mobile nav toggle, forms, project filter, gallery lightbox, analytics listener, Studio. Everything else is a Server Component.
- **Sync IO:** under Cache Components, calls like `new Date()` during prerender are a build error. The footer copyright year and similar values come from cached functions or build constants.

---

## 6. Content architecture (Sanity)

### 6.1 Studio

- Embedded at `/studio` via `NextStudio` (D-001). Desk structure groups content as:
  - **Settings:** Site Settings, Homepage
  - **Services**
  - **Projects:** Projects, Project Categories
  - **Blog:** Articles, Authors, Blog Categories
  - **Pages**
  - **Locations**
  - **Redirects**
- Singletons (`siteSettings`, `home`) have fixed IDs, no "create new" and no delete.
- Tools: Structure, Vision (dev only), Presentation (live preview with draft mode).
- A **"DEMO" badge** shows on any document whose `_id` starts with `demo-` (§6.5).
- Every field has a plain-English description written for non-technical editors.

### 6.2 Document types

| Type | Key fields | Validation and notes |
|---|---|---|
| `siteSettings` (singleton) | brandName, tagline, logo (+ light/dark variants), contact {phone, whatsapp, email, address {street, locality, city, state, postalCode}, mapUrl, hours}, socialLinks[], mainNav[] (links), footer {blurb, links}, areasServed[] → `location`, defaultSeo, organisation {legalName, foundingYear} | Phone and WhatsApp in E.164 format. Placeholder values flagged (§6.5) |
| `home` (singleton) | sections[] (page builder), seo | |
| `page` | title, slug, sections[], seo | Slug must not be one of `services`, `projects`, `blog`, `contact`, `studio`, `api`, `home` |
| `service` | title, slug, shortDescription, mainImage, intro (rich text), benefits[], process[] (steps), deliverables[], gallery[], faqs[], relatedProjects[] (optional manual picks), extraSections[] (page builder), displayOrder, seo | The fixed template keeps every service page consistent; `extraSections` gives flexibility. Projects that reference the service appear automatically |
| `project` | title, slug, category → `projectCategory`, location → `location`, locality (text), status (completed / under construction / concept), year, summary, body (rich text), specs {plotArea, builtUpArea, floors, facing, duration}, coverImage, gallery[] (image, alt, caption, **isRender** flag), youtubeUrl, instagramUrl, services[] → `service`, featured, seo | URLs validated per platform. Renders are labelled "3D render" on the site |
| `article` | title, slug, excerpt, body (rich text: headings, lists, images, callouts, internal links), coverImage, author → `author`, category → `blogCategory`, tags[], publishedAt, updatedAt, relatedServices[], relatedProjects[], faqs[], seo (+ canonicalUrl, noindex) | `publishedAt` required. `updatedAt` must be ≥ `publishedAt` |
| `author` | name, slug, role, bio, image, credentials[], sameAs[] | Editor note: only verified credentials. Credentials go into Person schema only when filled in |
| `projectCategory`, `blogCategory` | title, slug, description | |
| `location` | city, state, slug, isServiceArea, notes | Supports future city pages and `areaServed` schema. No pages are generated from it at launch |
| `redirect` | source, destination, permanent | Source must start with `/` and be unique. Destination must not itself be a redirect source (prevents chains) |

**Shared field rules:**
- **Slugs:** lowercase, hyphenated (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), unique per type, generated from title.
- **Images:** every image uses `imageWithAlt`. Alt text is required unless the editor ticks "decorative". Hotspot/crop is enabled.
- **SEO:** the `seo` object holds title (warning above 60 characters), description (warning outside 70–160), ogImage and noindex.

### 6.3 Page-builder sections (shared by `home`, `page` and `service.extraSections`)

`hero` · `richText` · `imageText` (split) · `featureList` · `processSteps` · `servicesGrid` (all or selected services) · `projectsShowcase` (featured or selected) · `articlesList` (latest or selected) · `gallery` · `faqBlock` · `ctaBanner` · `stats` (editor note: verified figures only).

Each section has one schema file (`sanity/schemaTypes/sections/x.ts`) and one renderer (`src/components/sections/X.tsx`), connected by a single `SectionRenderer` map. Adding a new section type means adding those two files.

Testimonials are left out until real testimonials exist. The structure allows adding them later. No Review or Rating schema will ever be generated.

### 6.4 Editor workflows (acceptance test in Phase 3)

- **New project:** Projects → Create → fill fields → upload multiple images (drag-and-drop) → paste YouTube/Instagram URL → SEO tab → Publish. The site updates within seconds (§5).
- **New article:** Blog → Articles → Create → write → cover image → author and category → FAQs → SEO tab → Publish. The blog list, article page, related links, sitemap and llms.txt all update through the same tags.
- **New service:** Services → Create → Publish. It appears in `/services`, the header/footer service links and the sitemap with no code change. Delete or unpublish removes it everywhere.

### 6.5 Demo and placeholder content system

- **Single source:** `sanity/seed/demo-content.ts` holds typed Sanity documents: site settings with placeholders, home, about, privacy policy (placeholder text), 6 services, about 6 demo projects, 3–4 demo articles, 1 author and categories.
- **Identification:** every demo document `_id` starts with `demo-`. The Studio shows a DEMO badge, and demo copy is written so it is obviously sample content.
- **Placeholder business data:** obviously fake values (e.g. phone `+91 00000 00000`, `hello@example.com`, address text starting `[Placeholder]`). `src/lib/site.ts` detects these patterns, and **structured data omits any field still holding a placeholder**. Fake details are never emitted as schema.
- **Images:** licence-cleared public photos, recorded with source URL, author and licence in `sanity/seed/images.ts` and `docs/DEMO_CONTENT.md`. In Sanity they are uploaded as real assets during seeding.
- **Commands:**
  - `npm run seed:demo` imports demo docs into a Sanity dataset (needs a write token).
  - `npm run demo:remove` deletes every `demo-*` document and draft.
  - `npm run check:launch` **fails** if any demo document or placeholder value remains, if enquiry delivery is not configured, or if indexing is enabled while those checks fail.
- **Indexing gate:** the site is `noindex` everywhere unless `NEXT_PUBLIC_SITE_INDEXABLE=true` **and** it is the production deployment. Demo content therefore cannot be indexed by Google by accident.

---

## 7. Data layer

### 7.1 Queries
All GROQ lives in `src/lib/sanity/queries.ts` using `defineQuery`. Sanity TypeGen generates result types into `src/types/sanity.generated.ts` (`npm run typegen`). Every public query filters `!(_id in path("drafts.**"))`, uses the `published` perspective outside draft mode, and projects only the fields the page needs.

### 7.2 Fetch helper
`sanityFetch({ query, params, tags })` handles four things:
- the `'use cache'` boundary, `cacheTag` and `cacheLife('content')`
- draft-mode perspective and token selection (token server-only)
- error handling
- returning `null` for missing documents, which pages map to `notFound()`

### 7.3 Local demo mode (no Sanity project yet)
When `NEXT_PUBLIC_SANITY_PROJECT_ID` is not set and the deployment is not production, the helper runs the **same GROQ query** with `groq-js` against the in-repo demo dataset. Image assets in that dataset point to the public photo URLs. This means:
- the full site runs and can be reviewed today, with no credentials
- there is no second code path for queries, and the TypeGen types are identical
- once Midgrow creates the Sanity project, setting the env vars and running `seed:demo` switches the site to Sanity with the same content

In production, missing Sanity configuration is a hard error, not a silent fallback.

### 7.4 Images
`SiteImage` is the only image component:
- **Sanity assets:** `next-sanity/image`. It applies crop/hotspot, right-sizes, serves AVIF/WebP via Sanity's CDN, and uses the LQIP blur placeholder. It is marked alpha, so it is wrapped here and next-sanity is pinned to an exact version.
- **Public demo URLs (local mode only):** `next/image` with a per-image loader that adds the CDN's width/quality/format parameters.
- **No Vercel image optimisation is used:** Sanity's CDN does the work, which avoids Vercel image quotas.
- **Implementation (Phase 2):** a single global loader (`images.loaderFile` → `src/lib/image-loader.ts`) adds `w`, `q`, `auto=format` and `fit` for both CDNs, because Server Components cannot pass a per-image loader function (D-031). Sanity crop/hotspot handling is added behind `SiteImage` in Phase 3.

The rules for every image:
- Explicit `width`/`height` or `fill` with an aspect-ratio box, so there is no layout shift.
- `sizes` is always set.
- `priority` goes **only** on the LCP image of each template.
- Everything else lazy-loads.
- Only quality `75` is used, which matches the Next 16 `images.qualities` default.

---

## 8. Lead generation

### 8.1 Flow

```
Form (client component, useActionState; works without JS)
  │  hidden: honeypot, render timestamp, submissionId (UUID), page path,
  │          UTM/referrer (captured on first landing), Turnstile token (if enabled)
  ▼
Server Action submitEnquiry(formType, formData)      src/lib/enquiry/actions.ts
  ▼
processEnquiry()                                     src/lib/enquiry/process.ts
  1. Validate + normalise with shared Zod schema (trim, length caps, phone → E.164 +91)
  2. Spam: honeypot filled → silent fake success; submitted < 3 s after render → reject;
     Turnstile verify (if configured); excessive links in message → reject
  3. Rate limit per hashed IP: 5 per 10 min (Upstash if configured, else per-instance memory)
  4. Duplicate guard: same submissionId within 10 min → return the original result
  5. CRM:  Zoho upsert Lead (identity fields) → add Note with full enquiry details
           (8 s timeout, 1 retry on network/5xx, automatic token refresh on 401)
  6. Email: business notification (HTML + plain text) with every field + CRM status
           (✓ synced with record link / ✗ failed: "add manually") → optional visitor
           acknowledgement
  7. Result:
       success  = CRM OK or business email OK
       failure  = both failed → visitor sees a clear message with phone / WhatsApp /
                  email alternatives
  8. Structured log per step: enquiry id, form type, outcome, error code — **no PII**
  ▼
Client: success state + dataLayer push (generate_lead + form-specific event)
```

**Why this order:** the email is the safety net. If Zoho is down or misconfigured, the full lead still reaches the inbox, flagged for manual entry. A lead is lost only if **both** channels fail, and then the visitor is told so and given direct contact options (D-006, revised).

### 8.2 Forms
- **Contact:** name*, phone*, email, subject, message*.
- **Project enquiry:** name*, phone*, email, project location, service required (options loaded from the Sanity `service` collection), plot/project details, estimated budget (optional ranges in ₹), message.
- **Fields:** phone is required because the Bhopal residential audience prefers calls/WhatsApp. Email is optional.
- **Labels and errors:** visible labels, inline errors announced with `aria-live`, `inputmode`/`autocomplete` attributes set, large touch targets.
- **Privacy:** a privacy notice line under each form links to `/privacy-policy`.

### 8.3 Spam and abuse
Honeypot and minimum fill time are always on. Turnstile is on when keys are set; its script loads **only on pages with a form**. Upstash rate limiting is used when configured, otherwise a per-instance memory limiter (best-effort).

### 8.4 Zoho CRM (Free edition, default settings)
- **Data centre (India):** accounts `https://accounts.zoho.in`, API `https://www.zohoapis.in`. Both are configurable.
- **Auth:** a Self Client OAuth app generates a long-lived refresh token once. The access token is cached in memory and refreshed on expiry or 401.
  - Scopes: `ZohoCRM.modules.leads.ALL`, `ZohoCRM.modules.notes.CREATE`, `ZohoCRM.settings.fields.READ`.
- **Default mapping** (in `src/lib/crm/zoho/config.ts`, overridable):

| Website field | Zoho Leads field | Notes |
|---|---|---|
| Name | `First_Name` + `Last_Name` | Split on the last space. A single word goes to `Last_Name` (the only mandatory field) |
| Phone | `Mobile` | Midgrow's own Free org has `Mobile` in use and no `Phone` field, so this is verified per org |
| Email | `Email` | |
| Project location | `City` | |
| Lead source | `Lead_Source` | Configurable value (default `Website`; the client should add this picklist option) |
| Everything else (form type, service, plot details, budget, message, page URL, UTM, submission id) | Note on the Lead | Keeps a history of every enquiry without overwriting earlier ones |

- **Duplicates:** upsert with `duplicate_check_fields: ["Email", "Mobile"]`. An existing lead is updated, and the new enquiry is added as a fresh Note.
- **Budget:** Free edition allows 5,000 API credits per 24 h and 5 concurrent calls. Each lead uses about 2–3 calls, far below the limit.
- **`npm run zoho:check`:** reads the org's Leads fields and verifies every mapped field exists before go-live. This avoids silent mismatches if the client's org differs.

Verified on 2026-11-21 against Midgrow's own Free-edition org (India DC), read-only: `Last_Name` is the only system-mandatory field and `Mobile` is present. The client's org is checked again in Phase 6.

### 8.5 Email (Nodemailer)
- Transport is built from `SMTP_*` env vars, so any SMTP provider works (Gmail App Password first, replaceable).
- Templates are plain TypeScript functions producing escaped HTML plus a text alternative. No extra template dependency.
- `Reply-To` on the business notification is the visitor's email when provided.
- Gmail limits: about 500/day for a personal account, about 2,000/day for Workspace. Delivery from a custom-domain `From` needs SPF/DKIM (documented in INTEGRATIONS.md).

### 8.6 Delivery modes
`ENQUIRY_DELIVERY_MODE=live|log`:
- **`log`** (default in local dev without credentials): runs validation and spam checks, logs a redacted summary and returns success. This lets the forms be developed and tested now.
- **Production:** `log` is refused. If neither CRM nor email is configured, the form shows the direct-contact fallback, and `check:launch` fails.

### 8.7 Direct contact
- **WhatsApp:** `https://wa.me/<digits>?text=<url-encoded context message>` (e.g. "Hi, I'm interested in Vastu-compliant planning").
- **Phone and email:** `tel:` and `mailto:` links.
- All three read from `siteSettings`, and all carry `data-track` attributes for analytics.

---

## 9. SEO, AEO and GEO

### 9.1 Metadata and canonicals
`src/lib/seo/metadata.ts` → `buildMetadata({ title, description, path, image, type, noindex, publishedTime, modifiedTime })`.

Every `generateMetadata` calls it. It handles:
- the title template `%s | Ideation Architect`
- defaults from `siteSettings`
- the canonical URL `SITE_URL + path` (never query strings)
- OG and Twitter cards with the image fallback chain: page image → section image → site default
- robots directives

Unique titles and descriptions are enforced by Studio warnings plus a build-time duplicate check in tests.

### 9.2 Indexing gate
`isIndexable()` is true only when `NEXT_PUBLIC_SITE_INDEXABLE=true` and `VERCEL_ENV === 'production'`.
- **When false:** every page gets `noindex, nofollow`, an `X-Robots-Tag` header is added, and robots.txt disallows all. This covers previews and the demo-content period.
- **When true:** normal rules apply, and individual pages and articles can still be noindexed from Studio.

### 9.3 robots.txt (`app/robots.ts`)
Allows `/`, disallows `/studio` and `/api/`, and links to the sitemap. CSS, JS and image paths are never blocked.

### 9.4 sitemap.xml (`app/sitemap.ts`)
- **Included:** static routes plus published, non-noindex `page`, `service`, `project` and `article` documents.
- **`lastModified`:** an article's `updatedAt`, falling back to `publishedAt`. Other documents use `_updatedAt`. Static index pages use the newest item they list. No invented dates.
- **Excluded:** drafts, noindex documents, `/studio` and API routes.
- It updates through the same cache tags as the pages.

### 9.5 Structured data (`src/lib/seo/jsonld.ts`)
- **Entity graph:** a single graph with stable `@id`s:
  - `#organization`: LocalBusiness subtype chosen and validated in Phase 7
  - `#website`
  - per-page `WebPage`
  - `BreadcrumbList`
  - `Service` (provider → `#organization`)
  - `BlogPosting` (author → `Person`, publisher → `#organization`)
  - `Person` for authors
  - `VideoObject` only when all required properties exist
- **Rules:**
  - Address, phone and geo appear only once they are real (placeholder detection, §6.5).
  - No ratings, reviews, awards or invented credentials.
  - FAQs render as visible, semantic Q&A. **FAQPage markup is not emitted by default**, because Google limits FAQ rich results to authoritative government/health sites, so it would add no search benefit (D-012).
- Validated in tests and with Google's Rich Results Test before launch.

### 9.6 AEO / GEO
- **Content:** question-style H2s in services and articles, with a 40–60-word direct answer under each, logical heading hierarchy, and FAQs written from real client questions.
- **Brand and location:**
  - Consistent name, address and phone (NAP) everywhere.
  - Locality context on projects: `location` + `locality`.
  - `areaServed` from `siteSettings`.
- **Authorship:** visible author bylines with bio.

### 9.7 llms.txt (`app/llms.txt/route.ts`)
Generated from Sanity: site summary, services with links, key pages, featured projects and recent articles. It is presented as a convenience for AI tools, not a ranking factor.

### 9.8 Internal linking
- **Services ↔ projects:** a project references its services, and each service lists the projects that reference it automatically.
- **Articles:** link to their related services and projects, and to related articles in the same category.
- **Every page:** breadcrumbs, and the footer lists all services and key pages.
- **Contact:** every template ends with an enquiry CTA.
- **Orphan check:** a test confirms no published document is unreachable.

### 9.9 Redirects
`redirect` documents are applied at build time through `next.config.ts` `redirects()` (D-007). A second Sanity webhook, filtered to `_type == "redirect"`, triggers a Vercel deploy hook.

### 9.10 Search Console
- **Verification:** the `GOOGLE_SITE_VERIFICATION` env var adds the HTML meta tag. DNS (domain property) verification is preferred and documented.
- **Sitemap submission:** steps documented. Nothing is claimed as verified until it actually is.

---

## 10. Analytics

- **Loading:** GTM only, via `@next/third-parties` `GoogleTagManager`, loaded after hydration. It is not loaded when `NEXT_PUBLIC_GTM_ID` is empty, or in draft mode and Studio.
- **Page views:** GA4 is configured inside GTM. Page views come from GA4's history-change page view, and **code never sends `page_view`**, so there are no duplicates.
- **Events** are pushed to `dataLayer` by a typed helper:

| Event | Trigger | Parameters (no PII) |
|---|---|---|
| `generate_lead` | Any successful enquiry | `form_type`, `service_slug` |
| `contact_form_submit` | Contact form success | `page_path` |
| `project_enquiry_submit` | Project enquiry success | `service_slug`, `budget_band` |
| `click_whatsapp` / `click_phone` / `click_email` | Click on a tracked link | `link_location` (header, footer, contact, floating, inline) |
| `view_service` | Service page view | `service_slug` |
| `view_project` | Project page view | `project_slug`, `project_category` |

- **Click tracking:** one delegated listener handles all `[data-track]` links, so no link becomes a client component.
- **No PII:** names, emails, phone numbers and message text are never sent to the data layer.
- **Consent:** a privacy notice on the forms plus a privacy policy page (client decision). Consent Mode wiring is added so a banner can be switched on later without code changes.

---

## 11. Environment variables

The complete list with descriptions is in [`.env.example`](../.env.example). The split:

- **Public (`NEXT_PUBLIC_*`, safe in the browser):**
  - site URL and indexable flag
  - Sanity project ID, dataset, API version
  - GTM ID
  - Turnstile site key
- **Server-only:**
  - Sanity read token and revalidate secret
  - SMTP settings and the notification address
  - Zoho OAuth and config
  - Turnstile secret, Upstash URL and token
  - delivery mode, Search Console verification code
- **Local scripts only (never on Vercel):**
  - Sanity write token, for seeding and removing demo content

`src/lib/env.ts` validates env vars with Zod at startup, grouped by feature. A missing **optional** integration disables that feature with a single warning. A missing **required** value fails the production build.

---

## 12. Deployment

- **GitHub:** a repository in the client's organisation. `main` deploys to production and every other branch gets a preview deployment.
- **Vercel:** a project in the client's team.
  - Environment variables are set per environment (Development / Preview / Production).
  - Preview deployments are always noindex (§9.2).
  - Node 22.
- **Sanity:** a project in the client's organisation, dataset `production`.
  - CORS origins: `http://localhost:3000`, the Vercel preview domain and the production domain.
  - Webhook 1: content changes → `/api/revalidate` (signed).
  - Webhook 2: redirects → Vercel deploy hook.
- **Domain:** points to Vercel, replacing the current site. A single canonical host (www or apex, decided at launch) with the other redirected 301. HTTPS is automatic on Vercel.
- **Plan note:** Vercel's Hobby plan is for non-commercial use. A business website should run on **Vercel Pro** (paid). This is a cost decision for Midgrow and the client (ISSUES I-015).

---

## 13. Testing strategy

| Layer | Tool | Covers |
|---|---|---|
| Static | `tsc --noEmit`, ESLint (flat config with jsx-a11y) | Type safety, lint, basic a11y |
| Unit | Vitest | Zod schemas, spam rules, phone normalisation, name split, Zoho mapping and error handling (mocked `fetch`), email template escaping, `buildMetadata`, JSON-LD builders, sitemap and llms.txt output, **every GROQ query run against the demo dataset via groq-js** |
| E2E | Playwright | All routes 200 / unknown slugs 404, journeys A, B and E (delivery in `log` mode, or live when credentials exist), forms with and without JS, no horizontal overflow at 360/390/430/768/1024/1280/1536 px, keyboard navigation, axe scan per template |
| Build | `next build` | Includes an empty-collection build test (I-016) |
| Links | linkinator over a local production build | Broken internal links and redirect chains |
| Performance | Lighthouse CI (mobile + desktop) on the production build; field data after launch | LCP / CLS / INP against targets. Reported as measured, never estimated |
| Live integrations | `npm run smoke:email`, `npm run smoke:zoho` | Run only when real credentials are present, and results are recorded honestly |
| CMS journeys C and D | Manual script in Phase 3/5 | Create → publish → appears on site and in sitemap without a redeploy |

---

## 14. Known risks carried into implementation

See [ISSUES.md](ISSUES.md): I-015 (Vercel plan), I-016 (empty `generateStaticParams`), I-017 (embedded Studio under Cache Components, verified in Phase 3), I-018 (`next-sanity/image` is alpha, so it is isolated in `SiteImage` and the version pinned), I-009 (Zoho picklist value and field mapping in the client's org).
