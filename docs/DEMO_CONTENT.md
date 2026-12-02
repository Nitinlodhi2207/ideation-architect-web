# Demo Content Register

Everything listed here is **demo material**, agreed with the client on 2026-11-21 (DECISIONS C-002, C-003). It must be **replaced or removed before launch**. `npm run check:launch` (Phase 3+) blocks go-live while demo documents remain.

## Photographs

- **Source:** Unsplash public image CDN (`images.unsplash.com`).
- **Licence: to confirm per photo.** Expected to be the [Unsplash License](https://unsplash.com/license) (commercial use allowed, attribution not required). This has **not been verified photo by photo**: earlier notes stating that the CDN only serves free-licence photos were an assumption, not something checked.
- **Photographer credit:** not recorded. The unsplash.com pages refuse automated clients, so licence and photographer must be checked by a person in a normal browser.
- Treat these photos as **internal review material** until checked. All are replaced before launch anyway.
- **How they were picked:** 40 candidates were checked as available on the CDN and reviewed visually on a contact sheet. Pools, American suburban houses and off-topic shots were excluded in favour of flat-roofed concrete-and-timber homes and warm interiors that suit a Bhopal residential audience.

| Key (`sanity/seed/images.ts`) | CDN photo id | Subject | Used for | Photographer |
|---|---|---|---|---|
| `houseTimberFacade` | 1600047509807-ba8f99d2cdde | Two-storey modern house, timber-clad volume | Homepage hero | to confirm |
| `houseDusk` | 1600585154340-be6161a56a0c | Timber-clad house lit at dusk | Demo project "House with a Timber Court" | to confirm |
| `houseWhiteCubic` | 1523217582562-09d0def993a6 | White cubic house with terraces | Demo project "House of White Terraces" | to confirm |
| `houseTimberEntrance` | 1600566753190-17f0baa2a6c3 | Timber entrance wall, pitched upper roof | Demo project "House with a Timber Screen"; Vastu service hero | to confirm |
| `livingRoomWarm` | 1618221195710-dd6b41faaea6 | Warm living room, clerestory windows | Demo project "Family Living Room" | to confirm |
| `livingRoomEarthy` | 1600210492486-724fe5c67fb0 | Living room with leather sofa and plants (may be a 3D render) | Homepage "Our approach"; Interior design service hero | to confirm |
| `architectDrawing` | 1503387762-592deb58ef4e | Architect drawing a plan by hand (third-party logo on shirt, I-027) | Building permission service hero; demo article | to confirm |
| `siteTeam` | 1541888946425-d81bb19240f5 | Site team inspecting reinforcement | Site supervision service hero | to confirm |
| `houseScreenFacade` | 1600573472592-401b489a3cdc | Perforated screen façade (a pool is visible in tall crops, so it is used only in wide crops) | Climate-responsive service hero | to confirm |
| `houseGatedFacade` | 1600563438938-a9a27216b4f5 | White house behind a slatted boundary wall | Architecture service hero; demo article | to confirm |
| `livingRoomModern` | 1600607687939-ce8a6c25118c | Open-plan living room, timber panelling | Demo article | to confirm |
| `constructionRebar` | 1504307651254-35680f356dfd | Workers tying slab reinforcement | Reserve | to confirm |

## Fictional demo documents (removed in bulk; IDs start with `demo-`)

- **Projects:** House with a Timber Court (Kolar Road), House with a Timber Screen (Arera Colony), Family Living Room (Hoshangabad Road), House of White Terraces (Bawadiya Kalan). The names, sizes, years and summaries are invented; the localities are real Bhopal areas used only for realism.
- **Articles:** three titles and excerpts. Bodies are added in 2B.3.

These photos are **not** Ideation Architect projects. In local demo mode they are hotlinked from the CDN. When seeded into Sanity (Phase 3) they are uploaded as assets and keep their `demo-` document IDs.

## Sample text and placeholders

- **Design-system preview** (`src/app/design-system/sample-data.ts`): service summaries paraphrase the services named in the brief and research report. Project names, localities and sizes are **fictional samples**.
- **Business details** are agreed placeholders: phone `+91 00000 00000`, `hello@example.com`, and address/hours prefixed `[Placeholder]`. `isPlaceholder()` detects them, and structured data omits them.
