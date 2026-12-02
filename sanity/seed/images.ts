/**
 * Demo photographs (DECISIONS C-003, ISSUES I-020). Full list with licence
 * notes: docs/DEMO_CONTENT.md.
 *
 * Source: Unsplash's image CDN (images.unsplash.com). Expected licence: Unsplash
 * License (free commercial use, no attribution required). The licence and
 * photographer of each photo are NOT individually verified, because the
 * unsplash.com photo pages could not be opened by an automated client. Both
 * are "to confirm" in DEMO_CONTENT.md. Use for internal review only until then.
 *
 * These are DEMO images. They are not Ideation Architect projects and must be
 * replaced by the client's own photographs before launch.
 */

const unsplash = (photoId: string) => `https://images.unsplash.com/photo-${photoId}`

export const demoImages = {
  houseTimberFacade: {
    url: unsplash('1600047509807-ba8f99d2cdde'),
    alt: 'Two-storey modern house with white walls, a timber-clad upper volume and a small front lawn',
  },
  houseDusk: {
    url: unsplash('1600585154340-be6161a56a0c'),
    alt: 'Contemporary two-storey house with dark timber cladding and large glazed rooms lit at dusk',
  },
  houseWhiteCubic: {
    url: unsplash('1523217582562-09d0def993a6'),
    alt: 'White cubic house with stepped terraces and a shaded entrance',
  },
  houseTimberEntrance: {
    url: unsplash('1600566753190-17f0baa2a6c3'),
    alt: 'Modern home with a timber-clad entrance wall and a pitched upper roof',
  },
  livingRoomWarm: {
    url: unsplash('1618221195710-dd6b41faaea6'),
    alt: 'Warm living room with clerestory windows, a grey sofa and leather ottomans',
  },
  livingRoomEarthy: {
    url: unsplash('1600210492486-724fe5c67fb0'),
    alt: 'Sunlit living room with a tan leather sofa, white armchairs and indoor plants',
  },
  architectDrawing: {
    url: unsplash('1503387762-592deb58ef4e'),
    alt: 'Architect drawing a floor plan by hand on tracing paper',
  },
  siteTeam: {
    url: unsplash('1541888946425-d81bb19240f5'),
    alt: 'Workers in helmets and high-visibility vests standing on a large construction site',
  },
  houseScreenFacade: {
    url: unsplash('1600573472592-401b489a3cdc'),
    alt: 'House with a white perforated screen façade beside a timber-clad volume',
  },
  houseGatedFacade: {
    url: unsplash('1600563438938-a9a27216b4f5'),
    alt: 'Two-storey white house with a gabled upper floor behind a slatted boundary wall',
  },
  livingRoomModern: {
    url: unsplash('1600607687939-ce8a6c25118c'),
    alt: 'Open-plan living room with a light sofa, timber wall panelling and large windows',
  },
  constructionRebar: {
    url: unsplash('1504307651254-35680f356dfd'),
    alt: 'Workers tying steel reinforcement on a slab during construction',
  },
} as const

export type DemoImageKey = keyof typeof demoImages
