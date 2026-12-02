# Design System — Ideation Architect

Status: **Phase 2 complete, awaiting visual approval** · Live preview: `/design-system` (local and preview deployments; 404 in production)

Direction: **warm premium**. The site should feel like a calm, confident architecture studio: warm neutrals, generous space, editorial serif headlines, real photography, and very little decoration. It must also feel approachable to Bhopal families planning a home, so copy and controls stay plain and clear.

---

## 1. Principles

1. **Photography and typography carry the design.** No gradients, glass effects, neon, heavy shadows or rounded "app" cards.
2. **One accent, used sparingly.** Terracotta marks the single most important action in a view and small details (numbers, bullets). Everything else is ink on warm neutrals.
3. **Lines, not boxes.** Content is grouped with hairline dividers and whitespace instead of bordered cards.
4. **Readable first.** Body text is 16px at a 1.7 line height with a maximum line length of about 68 characters. All text meets WCAG AA; body text meets AAA.
5. **Mobile is designed, not shrunk.** Text comes before images on phones, buttons go full width, and touch targets are at least 48px.

---

## 2. Colour

Defined as Tailwind v4 theme tokens in `src/styles/globals.css`. The default Tailwind palette is **removed**, so only these colours can be used. Contrast is enforced by `tests/unit/design-tokens.test.ts`.

| Token | Hex | Role | Key contrast |
|---|---|---|---|
| `canvas` | #F5F1EA | Page background (warm off-white) | ink 15.4:1 |
| `paper` | #FDFBF7 | Form fields, raised surfaces | ink 16.7:1 |
| `sand` | #EBE3D6 | Alternate section background (beige) | ink 13.6:1 |
| `stone` | #D9CDBB | Image placeholders, strong dividers | decorative |
| `line` | #DDD3C4 | Hairlines on canvas | decorative |
| `ink` | #1E1A16 | Text, primary buttons | — |
| `ink-soft` | #3A332C | Hover for ink | — |
| `muted` | #5E554B | Secondary text, hints | 6.5:1 on canvas |
| `subtle` | #8A7F72 | Input borders and icons only, **never text** | 3.5:1 (WCAG 1.4.11) |
| `placeholder` | #6F6457 | Placeholder text in fields | ≥ 4.5:1 on paper |
| `umber` | #2A231D | Footer surface | — |
| `on-umber` / `on-umber-muted` | #EDE5D8 / #B9AD9D | Text on umber | 12.4:1 / 7.0:1 |
| `accent` | #9A4A2B | Terracotta: key CTA, numbers, focus ring | white 6.2:1; on canvas 5.5:1 |
| `accent-hover` / `accent-soft` | #823C22 / #F1E2D8 | Hover, accent badge background | — |
| `error` / `error-soft` | #A3362A / #F6E3DE | Validation errors | 6.0:1 on canvas |
| `success` / `success-soft` | #3F6B4A / #E3ECE2 | Confirmation messages | 5.5:1 on canvas |

The current logo's electric blue and orange are deliberately **not** part of the palette (DECISIONS C-004).

---

### 2a. Homepage refinement (2026-11-26): why and what changed

Measured problems: canvas against sand is only **1.13:1**, so seven alternating bands read as one beige surface; terracotta appeared only on small buttons; headings at weight 360–400 lacked focus; there was no dark moment before the footer.

- **Rhythm:** light bands → one **dark umber band** (services) → light → a full **terracotta band** (closing call to action) → umber footer.
- **New token `accent-on-dark` #D98B62:** terracotta for dark backgrounds (5.8:1 on umber). The base terracotta is only 2.5:1 there.
- **Surface roles:** components read `--muted-fg`, `--accent-fg` and `--rule`, which each surface sets, so labels and rules stay legible on light, umber and terracotta without extra props.
- **Type:** heading weights raised to 440–480; new `type-hero` (up to 124px, weight 460) and `type-statement`; eyebrows lead with a short terracotta rule; CMS-chosen words can be set in terracotta (`emphasis`).
- **Layout:** full-width editorial hero; one-sentence statement band; services as large rows; projects with one lead image and two beside it; process numbers as large terracotta numerals on a continuous rule.
- All new colour pairs are in the contrast test.

## 3. Typography

Both families are self-hosted by `next/font` (`src/app/fonts.ts`). There are no requests to Google from visitors, and size-adjusted fallbacks prevent layout shift.

| Role | Family | Why |
|---|---|---|
| Headings (`font-display`) | **Fraunces** (variable weight + optical size) | Warm, crafted serif; optical sizing keeps large headlines refined and small titles sturdy |
| Body and interface (`font-sans`) | **Instrument Sans** (variable weight) | Clean, slightly narrow grotesque; reads well on phones; quietly architectural |

These were chosen by rendering three pairings side by side on the palette. Newsreader read as "newspaper", and Cormorant was too thin and wedding-like for this audience.

**Type scale** (fluid, `clamp()`; values are phone → large desktop):

| Utility | Size | Line height | Use |
|---|---|---|---|
| `type-display` | 42 → 80px | 1.02 | Homepage hero only |
| `type-h1` | 38 → 68px | 1.05 | Page titles |
| `type-h2` | 30 → 50px | 1.10 | Section titles |
| `type-h3` | 22 → 28px | 1.20 | Card titles, sub-sections |
| `type-h4` | 20px | 1.30 | Small titles |
| `type-lead` | 17 → 20px | 1.65 | Intro paragraphs |
| body (`text-base`) | 16px | 1.70 | Running text |
| `type-eyebrow` | 12px, uppercase, 0.16em tracking | 1.4 | Labels above headings, meta lines |

**Rules**
- Use `<Heading level={…} size={…}>`: the semantic level follows the document outline and the visual size is independent. Each page has exactly one `h1`.
- Headings use `text-wrap: balance`, paragraphs use `pretty`.
- Never set body copy in the serif, or headings in the sans.

---

## 4. Layout

| Item | Value |
|---|---|
| Content width | 1344px (`--container-site`); narrow 736px for forms and long text |
| Gutters | 16px phone · 24px tablet (≥ 640) · 40px desktop (≥ 1024) |
| Grid | 12 columns from `lg`; 1 column on phones, 2 from `sm` for card grids |
| Breakpoints | Tailwind defaults: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536 |
| Section spacing | `py-section` 72 → 136px; `py-section-sm` 48 → 88px |
| Header height | 72px, sticky, solid canvas background with hairline (no blur) |

Verified with no horizontal overflow at 360, 390, 430, 768, 1024, 1280, 1440 and 1920px (`tests/e2e/design-system.spec.ts`).

---

## 5. Shape and motion

- **Radius:** `rounded-xs` (2px) on buttons, inputs and badges only. Images and sections are square-edged.
- **Shadows:** none. Separation comes from tone (canvas / sand / umber) and hairlines.
- **Motion:** colour transitions of 200ms; image zoom on hover of 1.03× over 700ms; arrows nudge 4px. Easing `ease-soft`. Everything is disabled under `prefers-reduced-motion`. No animation library.

---

## 6. Components (Phase 2 set)

| Component | File | Notes |
|---|---|---|
| `Container` | `src/components/ui/Container.tsx` | Width + gutters |
| `Section` | `src/components/ui/Section.tsx` | Tone `canvas` · `sand` · `umber`; spacing `default` · `compact` · `none` |
| `Heading`, `Eyebrow`, `Lead` | `src/components/ui/Typography.tsx` | Level and size independent |
| `Button`, `ButtonLink` | `src/components/ui/Button.tsx` | Variants below; 48px (md) / 56px (lg) tall; external links open in a new tab |
| `TextLink` | `src/components/ui/TextLink.tsx` | Underlined "go to" link with arrow |
| `Badge` | `src/components/ui/Badge.tsx` | e.g. "3D render" on renders |
| `Icon` | `src/components/ui/Icon.tsx` | Project-drawn line icons, 1.5px stroke; decorative unless given a `title` |
| `Wordmark` | `src/components/brand/Wordmark.tsx` | **Placeholder logo** until the final logo arrives (I-001) |
| `Header` + `NavLinks` + `MobileNav` | `src/components/layout/` | Desktop nav marks the current section; mobile menu is a native modal `<dialog>` |
| `Footer` | `src/components/layout/Footer.tsx` | Umber surface; repeats every key link (no-JS navigation fallback) |
| `SkipLink` | `src/components/layout/SkipLink.tsx` | First focusable element |
| `Hero` | `src/components/sections/Hero.tsx` | Editorial split; image stretches to the text height on desktop |
| `SectionIntro` | `src/components/sections/SectionIntro.tsx` | Eyebrow + heading + supporting text + "see all" link |
| `ServiceCard` | `src/components/cards/ServiceCard.tsx` | Numbered, hairline-topped, whole card clickable through one link |
| `ProjectCard` | `src/components/cards/ProjectCard.tsx` | 4:5 or 3:2 image, meta line, serif title, optional "3D render" badge |
| `TextField`, `TextAreaField`, `SelectField` | `src/components/forms/Fields.tsx` | See §7 |
| `SiteImage` | `src/components/media/SiteImage.tsx` | The only image component; see §8 |

**Button variants**

| Variant | Use |
|---|---|
| `accent` | The single key conversion action in a view ("Start your project", "Send enquiry") |
| `primary` | Default strong action (header CTA, "View projects") |
| `outline` | Secondary action next to a primary one |
| `light` / `outline-light` | The same roles on the umber surface |

The remaining Phase 2 checklist items (image gallery, FAQ, CTA banner, breadcrumbs, process steps) follow these same tokens and are built in Phases 4–5 as the page-builder sections are implemented.

---

## 7. Forms

- A visible label on every field. Placeholders are examples only, never the label.
- Optional fields say **"(optional)"**; required fields are unmarked but carry `required` (GOV.UK convention, clearest for non-technical users).
- Hint text sits **above** the input so it is read before typing. Errors appear below with an icon, are linked via `aria-describedby`, and set `aria-invalid`.
- Controls are 48px tall with a 16px font, so iOS does not zoom on focus.
- Phone fields use `type="tel"` and `inputMode="tel"`, and every field sets `autocomplete`.

---

## 8. Imagery

- **Real photography of real work** is the goal. Until it arrives, licence-cleared demo photos are used (docs/DEMO_CONTENT.md) and must be replaced before launch.
- **Renders** always carry the "3D render" badge, so they are never presented as completed buildings.
- **Aspect ratios:**
  - project cards 4:5 (grid) or 3:2 (featured)
  - hero 4:3 on phones, 16:10 on tablets, text-height on desktop
- **Loading:** every image sits in a fixed-ratio box, so there is no layout shift. Exactly one image per page (the LCP image) loads with `loading="eager"` + `fetchPriority="high"`; all others lazy-load. This is checked by an e2e test.
- **Resizing:** images are resized and converted to AVIF/WebP by the source CDN (Sanity) through `src/lib/image-loader.ts`, never by Vercel.
- **Alt text** describes what is visible, in plain words, with no keyword stuffing.

---

## 9. Accessibility (built in, and tested)

- **Contrast:** AA for all text, AAA for body text, ≥ 3:1 for input borders and focus rings (unit test).
- **Focus:** one visible focus style everywhere (2px ring, terracotta on light surfaces, light on umber).
- **Keyboard:** skip link; the mobile menu traps focus, closes on Escape and returns focus to the Menu button (e2e test).
- **Names:** WCAG 2.5.3 Label in Name holds; the logo link's accessible name includes its visible text (an axe finding fixed during Phase 2).
- **Automated scan:** zero axe violations against WCAG 2.2 AA on the preview page (e2e test).

---

## 10. Performance budget

| Asset | Budget | Current |
|---|---|---|
| Preloaded fonts | ≤ 110 KB | ~97 KB (Fraunces 67 KB + Instrument Sans 30 KB, latin subset) |
| Client JS added by the design system | Nav active state + mobile menu only | `NavLinks`, `MobileNav` |
| LCP image | One per page, eager + high priority | Enforced by test |

If Fraunces needs to shrink in Phase 8, dropping the optical-size axis saves weight, at some cost to headline refinement.

---

## 11. Do / Don't

| Do | Don't |
|---|---|
| Use tokens (`bg-sand`, `text-muted`) | Hard-code hex values or reintroduce Tailwind's default palette |
| One accent button per view | Several terracotta buttons competing |
| Hairlines and whitespace to group | Boxed, shadowed, heavily rounded cards |
| Real or clearly labelled demo imagery | Stock photos presented as client projects |
| Plain, specific copy | Unverified claims ("No. 1 in Bhopal", invented years or awards) |
