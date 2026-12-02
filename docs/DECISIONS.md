# Decisions

Status key: **Proposed** (awaiting approval) · **Accepted** · **Superseded**

## Client / Midgrow decisions (2026-11-21)

| ID | Decision | Status |
|---|---|---|
| C-001 | Missing business details and credentials use clearly marked placeholders; Midgrow fills real values later | Accepted |
| C-002 | Demo projects, case studies and articles are built now. They must be removable in bulk and replaced with real ones | Accepted |
| C-003 | Images: publicly available, licence-cleared photos until real assets arrive | Accepted |
| C-004 | Warm premium palette from the brief; the current logo's blue/orange is not used | Accepted |
| C-005 | Logo: placeholder until Midgrow delivers the final assets | Accepted |
| C-006 | Services fully CMS-managed (add, edit, delete, reorder) using reusable components | Accepted |
| C-007 | Leads are emailed **and** stored directly in Zoho CRM (Free edition, default settings) | Accepted |
| C-008 | All accounts in the client's name, arranged by Midgrow | Accepted |
| C-009 | New site replaces the current domain; old-site search migration is low priority | Accepted |
| C-010 | Tone: premium, connecting with Bhopal residential homeowners | Accepted |
| C-011 | Free or freemium services may be used where needed | Accepted |
| C-012 | Claude Code builds everything (no split with other tools) | Accepted |
| C-013 | Privacy notice on forms + privacy policy page is sufficient for consent (no cookie banner at launch) | Accepted |

## Technical decisions

| ID | Decision | Status | Reason |
|---|---|---|---|
| D-001 | Single Next.js repo with Sanity Studio embedded at `/studio` (noindex, disallowed in robots) | Accepted | One deployment and one set of env vars. Studio code loads only on that route |
| D-002 | Content freshness via a signed Sanity webhook → `revalidateTag(tag, { expire: 0 })`, not the Live Content API | Accepted | Zero client JS on public pages. Secret-verified endpoint. `expire: 0` means the next visitor sees fresh content |
| D-003 | Service list for pages, nav, footer, forms and sitemap comes only from the Sanity `service` collection | Accepted | No hardcoded service list anywhere |
| D-004 | TypeScript 5.9.x, not 7.0 | Accepted | TS 7.0 is brand new; tool support is unverified. Next 16 needs ≥ 5.1 |
| D-005 | Analytics via GTM only; GA4 configured inside GTM; code never sends `page_view` | Accepted | Prevents duplicate page views |
| D-006 | Lead durability: Zoho first, then a business email that always contains the full lead plus CRM status; failure is shown only if both fail | Accepted | Fits C-007 with no extra database. The email is the safety net when the CRM fails |
| D-007 | Sanity-managed redirects applied at build time via `next.config` `redirects()`; a redirect webhook triggers a Vercel deploy hook | Accepted | No CMS call on every request |
| D-008 | Fonts self-hosted with `next/font` | Accepted | Performance; no layout shift |
| D-009 | Next.js 16 **Cache Components** (`'use cache'`, `cacheTag`, `cacheLife`) instead of the previous caching model | Accepted | Next.js docs say it becomes the default in the next major version; starting with it avoids a migration |
| D-010 | Cache tags per document **type**; every query tags all types it reads | Accepted | Small content set; guarantees related content never goes stale |
| D-011 | Local demo mode: when no Sanity project is configured (non-production), run the same GROQ queries with `groq-js` over a bundled demo dataset | Accepted | The site is fully reviewable without credentials, with no second query code path. Production without Sanity is a hard error |
| D-012 | FAQs rendered as visible semantic Q&A; FAQPage JSON-LD not emitted by default | Accepted | Google limits FAQ rich results to authoritative government/health sites; visible Q&A still serves AEO |
| D-013 | Demo docs use `_id` prefix `demo-`, carry a Studio badge, and have scripts to seed/remove them; `check:launch` blocks go-live while any remain | Accepted | Makes C-002 safe and reversible |
| D-014 | Indexing gate: `noindex` everywhere unless `NEXT_PUBLIC_SITE_INDEXABLE=true` on the production deployment | Accepted | Demo content and previews can never be indexed by accident |
| D-015 | Structured data omits any business field that still holds a placeholder | Accepted | No fake data in schema |
| D-016 | Images: Sanity CDN via `next-sanity/image`, wrapped in one `SiteImage` component; no Vercel image optimisation | Accepted | Crop/hotspot support, AVIF/WebP; avoids Vercel image quotas. The alpha API is isolated in one file |
| D-017 | Enquiry forms submit through Server Actions with `useActionState` (progressive enhancement); core logic in `src/lib/enquiry` | Accepted | Forms work without JS; logic stays testable and shared |
| D-018 | Zoho: upsert Lead (identity fields; duplicate check on Email + Mobile) + add a Note per enquiry; field mapping in config, checked by `npm run zoho:check` | Accepted | Keeps a history of repeat enquiries without overwriting; protects against org-specific field differences |
| D-019 | Phone required, email optional on forms | Accepted | The Bhopal residential audience prefers phone/WhatsApp |
| D-020 | ESLint 9.x (flat config), not 10 | Accepted | Verified on install: `eslint-plugin-react` 7.37, `eslint-plugin-import` 2.32 and `eslint-plugin-jsx-a11y` 6.10 (bundled by `eslint-config-next` 16.4.6) declare ESLint ≤ 9 as peers, so npm refuses ESLint 10 without forcing all peers. ESLint 9 now shows an end-of-life notice (ISSUES I-023) |
| D-021 | No category archive pages or city pages at launch; `location` type models future expansion | Accepted | Avoids thin pages (brief §11) |

## Implementation decisions (Phase 1 foundation, 2026-11-21)

| ID | Decision | Status | Reason |
|---|---|---|---|
| D-022 | Production requirements (site URL, Sanity project ID) are checked when `next.config.ts` loads, so a misconfigured production build fails immediately with a named list. Missing integrations (SMTP, Zoho…) never fail the build or crash pages | Accepted | A misconfigured production site should fail loudly at build, but one missing integration must not take the whole site down |
| D-023 | npm `overrides`: `smol-toml` → 1.9.1 (global) and `js-yaml` → 3.15.2 (inside `@vercel/frameworks` only) | Accepted | Clears the two **high**-severity advisories in the Sanity CLI's tooling without downgrading Sanity (npm's suggested "fix" was Sanity 5). Same-major bumps only |
| D-024 | All package versions pinned exactly in `package.json` | Accepted | Reproducible builds; `next-sanity/image` is alpha (D-016) |
| D-025 | Revalidation webhook logic lives in `src/lib/sanity/revalidate.ts`, with the route as a thin wrapper | Accepted | Unit-testable with real Sanity signatures |
| D-026 | `html lang="en-IN"` | Accepted | English content for an Indian audience |

## Design-system decisions (Phase 2, 2026-11-21, proposed pending visual approval)

| ID | Decision | Status | Reason |
|---|---|---|---|
| D-027 | Fonts: **Fraunces** (headings, variable wght + opsz) + **Instrument Sans** (body/UI), self-hosted via next/font | Proposed | Chosen by rendering three pairings on the palette. Newsreader read as "newspaper"; Cormorant was too thin and wedding-like for a family audience |
| D-028 | Palette: warm neutrals (canvas/paper/sand/stone), ink text, a single terracotta accent, umber footer. Tailwind's default palette is removed | Proposed | Warm premium per brief. One accent keeps CTAs unambiguous. Removing defaults prevents off-brand colours |
| D-029 | Contrast is enforced by a unit test that reads the real CSS tokens | Accepted | Prevents accessibility regressions when colours change |
| D-030 | Mobile menu is a native modal `<dialog>` (focus containment, Escape, focus return). Quick-contact actions sit above the services list | Proposed | Accessible with minimal JS; WhatsApp/Call visible without scrolling on phones |
| D-031 | One global next/image loader (`src/lib/image-loader.ts`) sends w/q/auto=format/fit to Sanity's CDN (and the demo-photo CDN). `next-sanity/image` is added behind `SiteImage` in Phase 3 for crop/hotspot | Accepted | Server components cannot pass a loader function to next/image; a global loader keeps resizing off Vercel (D-016) |
| D-032 | LCP image uses `loading="eager"` + `fetchPriority="high"` (Next 16 deprecated `priority`); exactly one per page | Accepted | Follows the Next 16.4 image docs; enforced by an e2e test |
| D-033 | Forms mark **optional** fields "(optional)" and put hints above inputs (GOV.UK convention) | Proposed | Clearest for non-technical visitors; fits "do not make every field mandatory" |
| D-034 | `/design-system` is an internal review route: noindex, unlinked, 404 on the production deployment | Accepted | Lets the client review components on preview deployments without exposing them publicly |
| D-036 | **UI/UX before Sanity** (Phase 2B inserted before Phase 3, agreed 2026-11-21). Pages never hold content in their code: they read Sanity-shaped demo documents through the real GROQ queries (local demo mode, D-011). Phase 3 then adds Studio schemas around those documents | Accepted | The client approves real pages, not a component sheet. Schemas fit the finished UI, with no rework. The data layer built now is production code |
| D-037 | `ensureStatic = 'navigation'` on the public site layout (Next 16.4) | Accepted | Every public page must be fully static (all CMS data is cached). Unknown slugs now return a **real 404**; with only Partial Prefetching they returned a streamed 200 "soft 404". The build fails if a page ever adds request-time work |
| D-038 | Mobile quick-contact bar (Call · WhatsApp · Enquire), fixed at the bottom below `lg`; plain links, no JS | Accepted | The audience is phone-first and prefers calling or messaging |
| D-039 | Desktop nav active state rendered inside `<Suspense>` (static fallback without the marker); the mobile menu no longer reads the URL | Accepted | Under Cache Components, `usePathname` suspends for slugs unknown at build time (Next 16 docs) |
| D-040 | Page-builder backgrounds alternate canvas/sand automatically after the hero | Accepted | Editors can reorder sections without breaking the visual rhythm; no tone field to get wrong |
| D-041 | Services, site settings, home and taxonomy are **real** documents with draft copy (no `demo-` prefix); only fictional projects and articles use `demo-` | Accepted | `demo:remove` must never delete the services or the homepage |
| D-042 | Services have an `overviewHeading` field for a question-style heading ("What is Vastu-compliant planning?") | Accepted | AEO: question heading followed by a direct answer |
| D-043 | `indexPage` singletons (`index-services`, `-projects`, `-blog`, `-contact`) hold the heading, intro, SEO and extra sections of list pages; `page` documents (About, Privacy, future pages) are built from the same sections | Accepted | Every page's text is editable in Sanity; one section library |
| D-044 | Demo projects and articles show a visible "Sample" label on their own page, derived from the `demo-` ID | Accepted | Reviewers never mistake them for real work; the label disappears with the demo document |
| D-045 | The enquiry form stays in place after load; the service from `?service=` is applied to it afterwards | Accepted | Swapping the form discarded anything typed before JavaScript loaded (slow phones) |
| D-046 | Until Phase 6 the form tells the visitor nothing was sent | Accepted | A success message for an enquiry nobody receives would lose leads |
| D-047 | YouTube loads only after pressing play (youtube-nocookie.com); only validated YouTube/Instagram URLs are used | Accepted | Performance, privacy, safe editor input |
| D-048 | URL slugs are pattern-checked before any query or cache entry | Accepted | Junk addresses cannot fill the cache |
| D-049 | Homepage refinement: light / umber / light / terracotta rhythm, heavier headings, editorial hero, statement band, `accent-on-dark` token, surface colour roles (docs/DESIGN_SYSTEM.md §2a) | Proposed (awaiting sign-off) | Measured low band contrast (1.13:1), little visible accent and light headings made the page feel flat |
| D-050 | Homepage order follows patterns from leading Indian practices (Studio Lotus, Morphogenesis, Archohm; others could not be read): image-led hero → statement → projects → services → why us → process → FAQ → journal → contact. Patterns only; no design, text or images copied | Proposed (awaiting sign-off) | Customers see the work first, then what the studio does and why to trust it, then how to start |
| D-051 | Typeface changed from Fraunces + Instrument Sans to **Archivo** (one variable family, width + weight axes): wide uppercase hero, wide bold headings, normal-width body. Replaces D-027 | Proposed (awaiting sign-off) | Client found the serif look generic; three options rendered on the real hero; Archivo reads most architectural. One preloaded file, 90 KB (was 97 KB) |
| D-052 | Hero is 16:9: on desktop the whole hero (text over photo); on phones/tablets the photo stays 16:9 and the text follows on the dark panel | Proposed (awaiting sign-off) | A 16:9 strip on a phone (~220px) cannot hold the headline and buttons without overflowing |
| D-053 | Projects carry a `videos` list (Instagram reels, YouTube incl. Shorts, Vimeo, https .mp4/.webm), replacing separate youtube/instagram fields. Videos play in a modal only after a tap; nothing loads from the platform before | Proposed | Requested reels on Recent work; performance and privacy |
| D-054 | Phones: services, articles and reels are swipe rows (next card peeks in); tablet/desktop: grids | Proposed | Full-width stacked tiles added ~5,000px of scrolling on phones |
| D-055 | "Journal" renamed "Articles" (URL stays /blog); article images 4:5 everywhere | Accepted (requested) | — |
| D-056 | Footer at most 40% of screen height at every tested size (e2e-enforced) | Accepted (requested) | — |
| D-035 | Lines, not boxes: content grouped by hairlines and tone changes; 2px radius only on controls; no shadows | Proposed | Architectural restraint; avoids the generic "agency template" look the brief rules out |
