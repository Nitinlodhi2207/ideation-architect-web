import { blocks, gallery, keyed } from './helpers'

/**
 * Long-form FICTIONAL demo content: project stories and article bodies.
 * Merged into the demo- documents in demo-content.ts and removed with them.
 * Articles give general guidance only and defer to the approving authority
 * for anything regulatory.
 */

type Extras = Record<string, Record<string, unknown>>

export const projectStories: Extras = {
  'demo-project-timber-court': {
    body: blocks(
      { h2: 'The brief' },
      'A family of five wanted a home where three generations could live together without getting in each other’s way, on a plot with neighbours close on both sides.',
      { h2: 'The challenge' },
      'With little light available from the sides, a conventional plan would have left the middle of the house dark for most of the day.',
      { h2: 'The design' },
      'The rooms are arranged around a shaded court that brings light and air into the centre. Timber screens filter the sun, and deep openings keep the living areas connected to the garden.',
    ),
    specs: { plotArea: '1,800 sq ft', builtUpArea: '2,400 sq ft', floors: 'G+1', facing: 'East' },
    gallery: gallery(['livingRoomModern', 'livingRoomWarm', 'livingRoomEarthy']),
    videos: keyed([{ url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', title: 'Sample video: Big Buck Bunny, Blender Foundation (CC BY 3.0), for testing only' }], 'v'),
  },
  'demo-project-timber-screen': {
    body: blocks(
      { h2: 'The brief' },
      'A house on a busy street that would feel private and calm inside, with room for a home office near the entrance.',
      { h2: 'The challenge' },
      'The front of the plot takes strong afternoon sun, exactly where the main rooms needed to be.',
      { h2: 'The design' },
      'A timber-clad entrance wall shades the front rooms and screens them from the street. Bedrooms sit at the quieter rear, and high-level openings let warm air escape.',
    ),
    specs: { plotArea: '2,000 sq ft', builtUpArea: '3,100 sq ft', floors: 'G+2', facing: 'West' },
    gallery: gallery(['houseTimberFacade', 'livingRoomEarthy', 'livingRoomModern']),
    videos: keyed([{ url: 'https://www.youtube.com/shorts/aqz-KE-bpKQ', title: 'Sample video: Big Buck Bunny, Blender Foundation (CC BY 3.0), for testing only' }], 'v'),
  },
  'demo-project-family-living': {
    body: blocks(
      { h2: 'The brief' },
      'One room that works for everyday family life and for guests, with storage that stays out of sight.',
      { h2: 'The design' },
      'A band of high windows brings in light without glare. Seating faces the garden, storage is built into the long wall, and wood, leather and linen keep the palette warm.',
    ),
    specs: { builtUpArea: '650 sq ft' },
    gallery: gallery(['livingRoomEarthy', 'livingRoomModern']),
  },
  'demo-project-white-terraces': {
    body: blocks(
      { h2: 'The brief' },
      'A compact home with outdoor space on every floor, planned according to Vastu.',
      { h2: 'The design' },
      'Each floor steps back to make a terrace shaded by the level above. The entrance, kitchen and puja room were placed first, and the rest of the plan followed from them.',
    ),
    specs: { plotArea: '1,500 sq ft', builtUpArea: '2,050 sq ft', floors: 'G+1', facing: 'North' },
    gallery: gallery(['houseGatedFacade', 'siteTeam', 'constructionRebar']),
  },
}

export const articleBodies: Extras = {
  'demo-article-building-permission-bhopal': {
    body: blocks(
      'Before you apply for building permission, it helps to gather everything in one place. Most delays come from something small: a missing paper, a mismatch between documents, or a drawing that does not match the plot.',
      { h2: 'What documents should you gather first?' },
      'Start with the papers that prove what you own and where it is. The exact list depends on your plot and the approving authority, but these are commonly asked for:',
      { li: 'Proof of ownership of the plot' },
      { li: 'Plot details, including dimensions and the road it faces' },
      { li: 'Identity documents of the owner or owners' },
      { li: 'Any earlier approvals for the layout or land use' },
      {
        callout:
          'Requirements change and differ from plot to plot. Always confirm the current list with the approving authority before you apply.',
      },
      { h2: 'Which drawings are needed?' },
      'Approval drawings show the building in a set format, including floor plans, elevations and the position of the building on the plot. They are different from the working drawings your contractor uses on site.',
      { h2: 'What causes delays?' },
      { li: 'Plot dimensions on paper that do not match the site' },
      { li: 'Names spelt differently across documents' },
      { li: 'Designs that do not leave the required open space' },
      { h2: 'When should you start?' },
      'Begin gathering documents while the house is being designed. If a problem appears, there is still time to solve it before construction is due to start.',
    ),
    faqs: keyed([
      {
        question: 'Can I start construction while the application is being processed?',
        answer: 'It is safest to wait until permission is granted. Ask the approving authority about the rules that apply to your plot.',
      },
      {
        question: 'Are approval drawings enough for my contractor?',
        answer: 'No. Approval drawings are for the authority. Your contractor also needs detailed working drawings.',
      },
    ]),
    updatedAt: '2026-11-18T09:00:00+05:30',
  },
  'demo-article-vastu-basics': {
    body: blocks(
      'Vastu is easiest to follow when it is considered before the first line of the plan is drawn. This article covers the questions families usually ask first.',
      { h2: 'Where does Vastu planning begin?' },
      'It begins with the plot: its shape, the direction it faces and the side the road is on. These decide which options are open for the entrance and the main rooms.',
      { h2: 'Which rooms matter most?' },
      'Families usually give priority to a few spaces:',
      { li: 'The main entrance' },
      { li: 'The kitchen' },
      { li: 'The puja room' },
      { li: 'The main bedroom' },
      { li: 'The staircase' },
      'Traditions differ between families and advisers, so it is worth agreeing early on which guidelines you want to follow.',
      { h2: 'How do you balance Vastu with light and air?' },
      'Place the priority rooms first, then use windows, courts and shaded openings to bring in daylight and breeze. Done in that order, one rarely has to be given up for the other.',
      {
        callout:
          'Share your Vastu priorities at the first meeting. Changing a kitchen or staircase position late affects structure, plumbing and cost.',
      },
    ),
  },
  'demo-article-summer-comfort': {
    body: blocks(
      'A home that stays cooler in summer is mostly the result of early decisions: which way it faces, where its windows are and how it is shaded.',
      { h2: 'Why does orientation matter?' },
      'Walls and windows that face west take strong afternoon sun. Placing staircases, stores or bathrooms on that side protects the rooms you use most.',
      { h2: 'How much shade does a window need?' },
      'Enough to keep out high summer sun while still letting in daylight. Overhangs, deep reveals, screens and balconies all help, and each suits a different direction.',
      { h2: 'How do you get air to move?' },
      { li: 'Put openings on two sides of a room where possible' },
      { li: 'Let warm air out through high-level openings or a stairwell' },
      { li: 'Keep the path between openings clear of solid partitions' },
      { h2: 'What about the roof?' },
      'The roof receives sun all day, so insulation, a reflective finish or a shaded terrace can make a clear difference to the top floor.',
    ),
  },
}
