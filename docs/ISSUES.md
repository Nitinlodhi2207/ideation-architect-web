# Issues, Blockers and Risks

Severity: **Critical** blocks launch · **High** blocks a phase · **Medium** · **Low**

## Open

| ID | Severity | Issue | Plan / needed to resolve |
|---|---|---|---|
| I-001 | Critical (launch) | Final logo not available; the current PNG is raster neon-on-black | Placeholder wordmark in use (C-005). Midgrow to supply SVG + light/dark variants before launch |
| I-004 | Critical (launch) | Real business details missing (phone, WhatsApp, email, address, hours, social links) | Placeholders in Sanity (C-001). `check:launch` blocks go-live until replaced |
| I-005 | Critical (launch) | Real projects and photos missing | Demo projects (C-002). Must be replaced or removed before indexing is enabled |
| I-008 | High (Phase 6) | Credentials missing: SMTP, Zoho OAuth, Sanity, GTM, Turnstile, Upstash | Placeholders in `.env.example`. Forms run in `log` mode until real values exist. Live integration tests will not be claimed until run |
| I-009 | Medium | The client's Zoho org may differ from defaults (e.g. Midgrow's org has no `Phone` field in use, and a `Website` Lead Source option may not exist) | Configurable mapping + `npm run zoho:check` against the client's org in Phase 6 |
| I-010 | Medium | Gmail SMTP limits (~500/day personal, ~2,000/day Workspace); custom-domain `From` needs SPF/DKIM | Fine for expected volume; document DNS records in INTEGRATIONS.md |
| I-011 | Medium | Privacy policy text needs client approval | Placeholder page in Sanity, marked for approval (C-013) |
| I-015 | Medium | Vercel Hobby is for non-commercial use; a business site should be on Vercel Pro (paid) | Cost decision for Midgrow/client before production deploy. Development and previews are unaffected |
| I-016 | Medium | Under Cache Components, an empty `generateStaticParams` fails the build (e.g. once all demo articles are deleted) | Implemented on `/services/[slug]` on all [slug] routes (reserved `__none__` slug → 404; unit tested). A full build with an empty collection is still to be run in Phase 5 |
| I-027 | Low | Demo photo `architectDrawing` shows another firm's logo on the person's shirt (used on the Building permission service, the Services list, the homepage journal and one demo article; removed from About and project galleries) | Acceptable for demo only; replaced together with all demo photos before launch |
| I-017 | Low (was Medium) | The embedded Studio under Cache Components: **build verified** (partial prerender, 2026-11-21). In-browser Studio rendering is not yet verified, because no Sanity project exists | Verify in Phase 3 with the real project; fallback: standalone Studio on `*.sanity.studio` |
| I-018 | Low | `next-sanity/image` is marked alpha | Isolated in `SiteImage`, next-sanity pinned to an exact version; fallback to `@sanity/image-url` + custom loader |
| I-019 | Low | Sanity Free plan limits (webhooks, datasets, seats) not yet confirmed for the client's project | Check when Midgrow creates the project. Hourly `cacheLife` safety net covers a missing webhook |
| I-020 | Medium | Demo photos: licence and photographer are **not individually verified** (expected Unsplash License; corrected 2026-11-25, earlier notes overstated this) | A person checks each photo page in a browser, or the photos are replaced, before the site is public |
| I-024 | Low | Preloaded fonts total ~97 KB (Fraunces with optical-size axis 67 KB + Instrument Sans 30 KB) | Within the 110 KB budget; re-evaluate with Lighthouse in Phase 8 (option: drop the opsz axis) |
| I-028 | Medium | `npm run seed:demo`, `demo:remove` and `check:launch` are described in the docs but **not written yet** | Phase 3 |
| I-029 | Medium | Video playback is browser-tested with YouTube only (a public, openly licensed sample). **Instagram, Vimeo and .mp4 embeds are unit-tested for URL handling but not played in a browser**, because no real reel exists yet; Instagram may also refuse embedding for some posts | Test with the client’s first real reel. Replace the sample video before launch |
| I-030 | Low | e2e tests and local demo mode load photos from an external CDN, so they need internet access | Ends when photos move into Sanity (Phase 3) |
| I-025 | Low | `SiteImage` currently handles URL images only; Sanity image objects (crop/hotspot) are added in Phase 3 behind the same interface | Phase 3 |
| I-021 | Low | `npm audit`: 15 **moderate** findings remain, all from one advisory (`minimatch` < 11, ReDoS-style DoS, GHSA-g3hv-75wg-m249) inside the Sanity CLI's `@oclif/core`, which requires `minimatch` ^10. Development/CLI tooling only, not part of the website served to visitors. Both **high** findings were fixed via overrides (D-023) | Re-run `npm audit` on each Sanity upgrade; remove overrides once upstream updates |
| I-022 | Low | `@sanity/cli` → `skills@1.9.0` declares Node ≥ 22.20; this machine runs 22.17 (npm shows an engine warning). Builds, tests and the Studio route work | Upgrade local Node to 22.20+ (or 24 LTS) when convenient; Vercel uses its current Node 22.x |
| I-023 | Low | ESLint 9.39.5 shows "no longer supported" on install; ESLint 10 is blocked by Next's bundled plugins' peer ranges (D-020) | Move to ESLint 10 once `eslint-plugin-react`, `-import` and `-jsx-a11y` list it as a peer |
| I-014 | Low | Author credentials unverified | Omitted from Person schema until supplied |

## Resolved / closed

| ID | Resolution | Date |
|---|---|---|
| I-002 | Palette: warm premium per brief; the logo's blue/orange is not used (C-004) | 2026-11-21 |
| I-003 | Old-site migration is low priority (C-009). Redirect system still built | 2026-11-21 |
| I-006 | Tone: premium, aimed at Bhopal residential homeowners (C-010) | 2026-11-21 |
| I-007 | Service list is CMS-managed; the 6 brief services are seeded as demo/starter content and can be edited, added or removed (C-006) | 2026-11-21 |
| I-012 | All accounts in the client's name, arranged by Midgrow (C-008) | 2026-11-21 |
| I-013 | Claude Code builds everything (C-012) | 2026-11-21 |
| — | Durable lead storage: Zoho + email safety net, no extra database (D-006) | 2026-11-21 |
| I-026 | Console-error allowlist removed: every linked page exists and a crawl test checks all internal links | 2026-11-25 |
| — | Soft 404 on unknown slugs (200 + streamed not-found) under Partial Prefetching → fixed with `ensureStatic = 'navigation'` (D-037); e2e asserts a real 404 | 2026-11-21 |
| — | `usePathname` outside Suspense broke dynamic service routes under Cache Components → fixed (D-039) | 2026-11-21 |
| — | High-severity audit findings (`js-yaml`, `smol-toml` in Sanity CLI tooling) fixed with same-major overrides (D-023) | 2026-11-21 |
