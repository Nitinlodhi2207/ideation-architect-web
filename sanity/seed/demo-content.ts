/**
 * Demo and placeholder content: the single source for both
 *   - local demo mode (queried in memory with groq-js, ARCHITECTURE §7.3)
 *   - seeding a real Sanity dataset (`npm run seed:demo`, Phase 3)
 *
 * Three kinds of document live here (ARCHITECTURE §6.5, DECISIONS D-013):
 *   1. FICTIONAL demo content: projects and articles. `_id` starts with "demo-",
 *      and they are removed in bulk before launch.
 *   2. REAL entities with DRAFT copy: services, site settings, home, taxonomy.
 *      These stay; their wording is a draft for client review (docs/CONTENT_REQUIREMENTS.md).
 *   3. PLACEHOLDER business details (e.g. hours), detected
 *      by `isPlaceholder()` and never emitted as structured data.
 *
 * Copy rules: no invented numbers, prices, timelines, awards or credentials.
 */
import { indexPages, pages } from './demo-pages'
import { articleBodies, projectStories } from './demo-stories'
import { blocks, demoImageAssets, image, keyed, ref, refs, type SeedDocument, slug } from './helpers'

export type { SeedDocument } from './helpers'

// ---------------------------------------------------------------------------
// Site settings (singleton)
// ---------------------------------------------------------------------------
const siteSettings: SeedDocument = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  brandName: 'Ideation Architect',
  // Brand promise quoted in the Nov 2026 brand & market research report.
  tagline: 'Create a home that defines who you are',
  description:
    'An architecture and interior design studio in Bhopal, designing practical, Vastu-compliant homes for families.',
  contact: {
    phone: '+91 95895 48866',
    whatsapp: '+91 95895 48866',
    email: 'Info@ideationarchitect.in',
    address: {
      street: 'Second Floor, Aakansha Building, 219, Near Vishal Mega Mart',
      locality: 'ZONE 01, Maharana Pratap Nagar',
      city: 'Bhopal',
      state: 'Madhya Pradesh',
      postalCode: '462011',
    },
    hours: '[Placeholder] Mon–Sat, 10:00–19:00',
  },
  socialLinks: keyed([
    { platform: 'linkedin', url: 'https://www.linkedin.com/company/ideation-architectt/' },
    { platform: 'instagram', url: 'https://www.instagram.com/ideation_architect/' },
    { platform: 'facebook', url: 'https://www.facebook.com/p/Ideation-Architect-61580131855469/' },
    { platform: 'youtube', url: 'https://www.youtube.com/@IdeationArchitect' },
  ]),
  mainNav: keyed([
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Articles', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ]),
  headerCta: { label: 'Start your project', href: '/contact' },
  footer: {
    studioLinks: keyed([
      { label: 'About', href: '/about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Articles', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ]),
    legalLinks: keyed([{ label: 'Privacy policy', href: '/privacy-policy' }]),
  },
  areasServed: refs(['location-bhopal']),
}

// ---------------------------------------------------------------------------
// Taxonomy
// ---------------------------------------------------------------------------
const taxonomy: SeedDocument[] = [
  { _id: 'location-bhopal', _type: 'location', city: 'Bhopal', state: 'Madhya Pradesh', slug: slug('bhopal'), isServiceArea: true },
  { _id: 'project-category-residential', _type: 'projectCategory', title: 'Residential', slug: slug('residential') },
  { _id: 'project-category-interior', _type: 'projectCategory', title: 'Interior', slug: slug('interior') },
  { _id: 'blog-category-approvals', _type: 'blogCategory', title: 'Approvals', slug: slug('approvals') },
  { _id: 'blog-category-planning', _type: 'blogCategory', title: 'Planning', slug: slug('planning') },
  { _id: 'blog-category-design', _type: 'blogCategory', title: 'Design', slug: slug('design') },
  { _id: 'author-studio', _type: 'author', name: 'Ideation Architect', slug: slug('ideation-architect'), role: 'Studio' },
]

// ---------------------------------------------------------------------------
// Services: real services from the brief, DRAFT copy for client review
// ---------------------------------------------------------------------------
const services: SeedDocument[] = [
  {
    _id: 'service-architecture',
    _type: 'service',
    title: 'Architecture',
    slug: slug('architecture'),
    displayOrder: 1,
    shortDescription:
      'Complete house design, from the first floor plan and 3D elevations to working drawings your contractor can build from.',
    heroImage: image('houseGatedFacade'),
    overviewHeading: 'What does an architect do for your home?',
    overview: blocks(
      'Architecture is where your home takes shape: how rooms connect, where light comes in, how the house sits on your plot and how it looks from the street.',
      'We design the whole house with you. That means floor plans for each level, 3D elevations so you can see the finished home before construction starts, and detailed working drawings for your contractor covering foundations, beams, slabs, staircases, doors and windows.',
    ),
    atAGlance: {
      idealFor: 'Families building a new house on their own plot, including G+1 and G+2 homes',
      youReceive: 'Floor plans, 3D elevations and a full set of working drawings',
      whenToStart: 'As soon as you have a plot, before you speak to a contractor',
    },
    deliverables: [
      'Plot and site study',
      'Floor plans for every level',
      '3D front elevation',
      'Working drawings for foundations, beams and slabs',
      'Staircase, door and window details with sizes',
    ],
    benefits: keyed([
      { title: 'A plan that fits your family', text: 'Rooms are sized and placed around how you actually live, now and as the family grows.' },
      { title: 'See it before you build', text: '3D elevations let you agree on the look of the house before construction begins.' },
      { title: 'Fewer surprises on site', text: "Detailed drawings answer your contractor's questions before they turn into expensive decisions on site." },
    ]),
    process: keyed([
      { title: 'Brief and site visit', text: "We discuss your family's needs, budget and plot, and study the site." },
      { title: 'Concept plans', text: 'Layout options for each floor, refined with you.' },
      { title: '3D elevation', text: 'The front of the house designed and visualised in 3D.' },
      { title: 'Working drawings', text: 'A complete drawing set your contractor can build from.' },
    ]),
    faqs: keyed([
      {
        question: 'What drawings will I receive?',
        answer:
          'Floor plans for each level, a 3D front elevation and working drawings that detail foundations, beams, slabs, staircases, doors and windows. The exact set is confirmed for your project at the first consultation.',
      },
      {
        question: 'Do I need an architect if I already have a contractor?',
        answer:
          'A contractor builds; an architect designs and documents what should be built. Clear drawings help your contractor price the work accurately and reduce changes on site.',
      },
      {
        question: 'Can you design a house for a small plot?',
        answer:
          'Yes. Careful planning matters most on smaller plots, where every room size, staircase position and window counts.',
      },
    ]),
    seo: {
      title: 'Architecture & House Design in Bhopal',
      description:
        'House design for families in Bhopal: floor plans, 3D elevations and working drawings your contractor can build from.',
    },
  },
  {
    _id: 'service-vastu-compliant-planning',
    _type: 'service',
    title: 'Vastu-compliant planning',
    slug: slug('vastu-compliant-planning'),
    displayOrder: 2,
    shortDescription:
      'Home layouts planned around Vastu principles, without giving up daylight, ventilation or modern living.',
    heroImage: image('houseTimberEntrance'),
    overviewHeading: 'What is Vastu-compliant planning?',
    overview: blocks(
      'For many families, a new home must follow Vastu. Vastu-compliant planning means arranging the entrance, rooms, kitchen, staircase and openings according to Vastu principles from the very first layout, rather than adjusting a plan that is already finished.',
      'Because Vastu is considered from the start, the plan can respect it and still work well, with good natural light, cross-ventilation and practical room sizes.',
    ),
    atAGlance: {
      idealFor: 'Families who want their new home to follow Vastu',
      youReceive: 'Vastu-compliant floor plans, with the reasoning for key placements explained',
      whenToStart: 'Before the first floor plan is drawn',
    },
    deliverables: [
      'Plot orientation and entrance study',
      'Vastu-compliant floor plans for each level',
      'Placement of kitchen, bedrooms, puja room and staircase',
      'Coordination with the architecture and interiors',
    ],
    benefits: keyed([
      { title: 'Peace of mind', text: 'Your home follows the principles that matter to your family.' },
      { title: 'No trade-off on comfort', text: 'Light, air and space are planned alongside Vastu, not sacrificed for it.' },
      { title: 'Decided early, built right', text: 'Getting Vastu right at the planning stage avoids costly changes later.' },
    ]),
    process: keyed([
      { title: 'Plot and orientation', text: 'We study the plot, the road side and the directions.' },
      { title: 'Your Vastu brief', text: 'We understand which Vastu guidelines matter most to your family.' },
      { title: 'Layout options', text: 'Floor plans that place each space according to Vastu.' },
      { title: 'Final plan', text: 'A finalised plan, ready for elevations and working drawings.' },
    ]),
    faqs: keyed([
      {
        question: 'Can a modern home also be Vastu-compliant?',
        answer:
          'Yes. Vastu deals with orientation and placement, while modern design deals with form, materials and light. Planned together from the start, a home can respect both.',
      },
      {
        question: 'Does the direction of my plot matter?',
        answer:
          "The plot's orientation and road side affect where the entrance and main rooms can go. We study this first, so the plan works for your specific plot.",
      },
    ]),
    seo: {
      title: 'Vastu-Compliant House Planning in Bhopal',
      description:
        'Vastu-compliant floor plans for new homes in Bhopal, planned from the first layout with daylight and ventilation in mind.',
    },
  },
  {
    _id: 'service-interior-design',
    _type: 'service',
    title: 'Interior design',
    slug: slug('interior-design'),
    displayOrder: 3,
    shortDescription:
      'Interiors planned together with the architecture, so finishes, furniture and lighting feel like one considered home.',
    heroImage: image('livingRoomEarthy'),
    overviewHeading: 'What does interior design include?',
    overview: blocks(
      'Interior design turns rooms into places to live: layouts, finishes, built-in furniture, lighting and colour. When it is planned alongside the architecture, electrical points, plumbing and storage end up exactly where they are needed.',
      'We design interiors for new homes and for homes being renovated, with 3D views so you can see each room before work begins.',
    ),
    atAGlance: {
      idealFor: 'New homes nearing construction, and existing homes being renovated',
      youReceive: 'Room layouts, 3D views, material selections and drawings for carpenters and contractors',
      whenToStart: 'Ideally during design, before walls and wiring are fixed',
    },
    deliverables: [
      'Furniture and room layouts',
      '3D views of key rooms',
      'Material, colour and finish selection',
      'Built-in furniture and kitchen drawings',
      'Lighting layout',
    ],
    benefits: keyed([
      { title: 'One design, inside and out', text: 'Interiors continue the architecture instead of being added on later.' },
      { title: 'Storage where you need it', text: 'Built-ins are planned with the rooms, not squeezed in afterwards.' },
      { title: 'Decisions made on paper', text: 'Seeing rooms in 3D means fewer changes, and less waste, once work begins.' },
    ]),
    process: keyed([
      { title: 'Brief and measurements', text: 'How you use each room, what you own and what you need.' },
      { title: 'Layouts and mood', text: 'Furniture layouts and a direction for materials and colour.' },
      { title: '3D views and selections', text: 'Key rooms visualised, finishes chosen with you.' },
      { title: 'Drawings for execution', text: 'Detailed drawings for carpenters, electricians and contractors.' },
    ]),
    faqs: keyed([
      {
        question: 'When should interior design start?',
        answer:
          'As early as possible. If interiors are planned during the architectural design, electrical points, plumbing and storage can be placed correctly from the start.',
      },
      {
        question: 'Will I see the rooms before work starts?',
        answer: 'Yes. We prepare 3D views of key rooms so you can review layouts, materials and colours before anything is built.',
      },
      {
        question: 'Do you help choose materials and finishes?',
        answer: 'Yes. Material, colour and finish selection is part of the service, matched to your budget.',
      },
    ]),
    seo: {
      title: 'Interior Design for Homes in Bhopal',
      description:
        'Home interiors planned with the architecture: layouts, 3D views, materials and drawings for new and renovated homes in Bhopal.',
    },
  },
  {
    _id: 'service-climate-responsive-design',
    _type: 'service',
    title: 'Climate-responsive design',
    slug: slug('climate-responsive-design'),
    displayOrder: 4,
    shortDescription:
      'Homes oriented, shaded and ventilated for hot summers and heavy monsoon rain, so they stay comfortable with less energy.',
    heroImage: image('houseScreenFacade'),
    overviewHeading: 'What is climate-responsive design?',
    overview: blocks(
      'Bhopal has hot summers and a heavy monsoon. A climate-responsive home uses orientation, shading, ventilation and materials to stay cooler in summer and handle the rain well, so it relies less on fans and air-conditioning.',
      'These are design decisions, not add-ons: which way the windows face, how deep the overhangs are, how air moves through the house. They cost little when planned early and are difficult to add later.',
    ),
    atAGlance: {
      idealFor: 'Anyone building a new home who wants it naturally comfortable',
      youReceive: 'A design that uses orientation, shading and airflow, built into your drawings',
      whenToStart: 'At the concept stage, with the first floor plans',
    },
    deliverables: [
      'Sun path and orientation study',
      'Window placement for cross-ventilation',
      'Shading: overhangs, screens and verandas',
      'Material and roof suggestions for heat',
      'Monsoon-ready detailing for roofs and openings',
    ],
    benefits: keyed([
      { title: 'Cooler rooms', text: 'Shade and airflow keep heat out before it builds up inside.' },
      { title: 'Lower running costs', text: 'Less reliance on fans and air-conditioning can reduce electricity bills.' },
      { title: 'Ready for the monsoon', text: 'Roofs, openings and overhangs detailed for heavy rain.' },
    ]),
    process: keyed([
      { title: 'Site and sun study', text: 'How the sun, wind and rain meet your plot through the year.' },
      { title: 'Orientation and openings', text: 'Rooms and windows placed for light without heat.' },
      { title: 'Shade and materials', text: 'Overhangs, screens and materials chosen for the climate.' },
      { title: 'Built into the drawings', text: 'Every measure documented so it is built as designed.' },
    ]),
    faqs: keyed([
      {
        question: 'Does climate-responsive design cost more?',
        answer:
          'Most measures are design decisions, such as orientation, window placement and overhangs, so they add little cost when planned from the start. Some materials or screens may add cost, which we discuss with you first.',
      },
      {
        question: 'Can it be combined with Vastu?',
        answer:
          'Yes. Both deal with orientation and placement, and we plan them together so the house respects Vastu and stays comfortable.',
      },
      {
        question: 'Will my home still need air-conditioning?',
        answer: 'Possibly, during the hottest weeks. A well-designed home needs it less often and for shorter periods.',
      },
    ]),
    seo: {
      title: 'Climate-Responsive Home Design in Bhopal',
      description:
        'Homes designed for Bhopal’s summers and monsoon: orientation, shading, ventilation and materials planned from the first sketch.',
    },
  },
  {
    _id: 'service-building-permission',
    _type: 'service',
    title: 'Building permission',
    slug: slug('building-permission'),
    displayOrder: 5,
    shortDescription:
      'Drawings and documents prepared for building permission and TNCP approvals, with guidance at every step.',
    heroImage: image('architectDrawing'),
    overviewHeading: 'Why do you need building permission?',
    overview: blocks(
      'Before construction can start, most new buildings in Bhopal need approved drawings. The process involves specific drawings, documents and checks against building rules, and delays usually come from missing or incorrect paperwork.',
      'We prepare the drawings to the required standards, help you put together the documents and guide you through the approval process, including Town and Country Planning (TNCP) approvals where your plot needs them.',
    ),
    atAGlance: {
      idealFor: 'Plot owners preparing to build who need approved drawings',
      youReceive: 'Approval-ready drawings and guidance through submission',
      whenToStart: 'Once your design is final, before construction',
    },
    deliverables: [
      'Check of plot documents and applicable rules',
      'Drawings prepared for submission',
      'Help assembling the required documents',
      'Guidance through submission and queries',
      'TNCP approval support where applicable',
    ],
    benefits: keyed([
      { title: 'Fewer rejections', text: 'Drawings and documents prepared correctly the first time.' },
      { title: 'Clear next steps', text: 'You know what is needed, and when, at every stage.' },
      { title: 'Build with confidence', text: 'Start construction knowing your drawings are approved.' },
    ]),
    process: keyed([
      { title: 'Document check', text: 'We review your plot papers and the rules that apply.' },
      { title: 'Approval drawings', text: 'Drawings prepared in the required format.' },
      { title: 'Submission', text: 'Your application submitted with the right documents.' },
      { title: 'Follow-up', text: 'Queries answered until approval is granted.' },
    ]),
    faqs: keyed([
      {
        question: 'Do I need building permission to build my house?',
        answer:
          'In most cases, yes. New construction and many extensions require approved drawings. We check what applies to your plot at the first consultation.',
      },
      {
        question: 'What documents are usually needed?',
        answer:
          'Typically proof of ownership, plot details and the building drawings. The exact list depends on your plot and the approving authority, so we confirm it for your project.',
      },
      {
        question: 'What is TNCP approval?',
        answer:
          'TNCP is the Town and Country Planning department. Depending on where your plot is, layout or land-use approvals from TNCP may be needed alongside building permission.',
      },
    ]),
    seo: {
      title: 'Building Permission & TNCP Approval Help in Bhopal',
      description:
        'Approval-ready drawings and step-by-step guidance for building permission and TNCP approvals in Bhopal.',
    },
  },
  {
    _id: 'service-site-supervision-project-management',
    _type: 'service',
    title: 'Site supervision & PMC',
    slug: slug('site-supervision-project-management'),
    displayOrder: 6,
    shortDescription:
      'Regular site visits and project coordination, so construction follows the drawings and decisions are made on time.',
    heroImage: image('siteTeam'),
    overviewHeading: 'What are site supervision and PMC?',
    overview: blocks(
      'Good drawings only pay off if they are built correctly. Site supervision means we visit the site at key stages to check that work matches the drawings and to resolve questions with your contractor.',
      'Project management consultancy (PMC) goes further: coordinating the people and materials involved, keeping an eye on quality and schedule, and helping you make decisions with full information.',
    ),
    atAGlance: {
      idealFor: 'Owners who cannot be on site every day, or who want an expert checking quality',
      youReceive: 'Site visits at key stages, quality checks and coordination support',
      whenToStart: 'Before construction begins',
    },
    deliverables: [
      'Site visits at key construction stages',
      'Checks of work against the drawings',
      'Answers to contractor queries',
      'Material specification support',
      'Progress updates for you',
    ],
    benefits: keyed([
      { title: 'Built as designed', text: 'Work is checked against the drawings at the stages that matter.' },
      { title: 'Problems caught early', text: 'Issues are spotted before they are cast in concrete.' },
      { title: 'Less stress for you', text: 'An expert on your side when decisions need to be made.' },
    ]),
    process: keyed([
      { title: 'Kick-off', text: 'Drawings, schedule and responsibilities agreed with your contractor.' },
      { title: 'Stage visits', text: 'Site visits at foundations, structure and finishing stages.' },
      { title: 'Checks and queries', text: 'Work checked against drawings; questions resolved.' },
      { title: 'Handover', text: 'Final checks before you move in.' },
    ]),
    faqs: keyed([
      {
        question: 'How often do you visit the site?',
        answer:
          'Visits are planned around key construction stages, such as foundations, slabs and finishing. The schedule is agreed with you before work starts.',
      },
      {
        question: 'Do you replace my contractor?',
        answer: 'No. Your contractor builds the house; we check that the work follows the drawings and help coordinate decisions.',
      },
      {
        question: 'What is the difference between site supervision and PMC?',
        answer:
          'Supervision focuses on checking work against the drawings. PMC adds coordination of people, materials, quality and schedule across the whole project.',
      },
    ]),
    seo: {
      title: 'Site Supervision & Project Management (PMC) in Bhopal',
      description:
        'Site visits, quality checks and project coordination so your Bhopal home is built as designed.',
    },
  },
]

// ---------------------------------------------------------------------------
// Projects: FICTIONAL demo content (removed before launch)
// ---------------------------------------------------------------------------
const projects: SeedDocument[] = [
  {
    _id: 'demo-project-timber-court',
    _type: 'project',
    title: 'House with a Timber Court',
    slug: slug('house-with-a-timber-court'),
    category: ref('project-category-residential'),
    location: ref('location-bhopal'),
    locality: 'Kolar Road',
    status: 'completed',
    year: 2025,
    summary: 'A two-storey family home organised around a shaded court, with timber screens and deep openings.',
    specs: { floors: 'G+1', builtUpArea: '2,400 sq ft' },
    coverImage: image('houseDusk'),
    services: refs(['service-architecture', 'service-vastu-compliant-planning', 'service-interior-design']),
    featured: true,
  },
  {
    _id: 'demo-project-timber-screen',
    _type: 'project',
    title: 'House with a Timber Screen',
    slug: slug('house-with-a-timber-screen'),
    category: ref('project-category-residential'),
    location: ref('location-bhopal'),
    locality: 'Arera Colony',
    status: 'completed',
    year: 2025,
    summary: 'A timber-clad entrance wall shades the front rooms from the afternoon sun and gives the house a quiet, private face to the street.',
    specs: { floors: 'G+2', builtUpArea: '3,100 sq ft' },
    coverImage: image('houseTimberEntrance'),
    services: refs(['service-architecture', 'service-climate-responsive-design', 'service-building-permission']),
    featured: true,
  },
  {
    _id: 'demo-project-family-living',
    _type: 'project',
    title: 'Family Living Room',
    slug: slug('family-living-room'),
    category: ref('project-category-interior'),
    location: ref('location-bhopal'),
    locality: 'Hoshangabad Road',
    status: 'completed',
    year: 2024,
    summary: 'A warm, high-ceilinged living room with clerestory light, built-in storage and natural materials.',
    specs: { builtUpArea: '650 sq ft' },
    coverImage: image('livingRoomWarm'),
    services: refs(['service-interior-design']),
    featured: true,
  },
  {
    _id: 'demo-project-white-terraces',
    _type: 'project',
    title: 'House of White Terraces',
    slug: slug('house-of-white-terraces'),
    category: ref('project-category-residential'),
    location: ref('location-bhopal'),
    locality: 'Bawadiya Kalan',
    status: 'completed',
    year: 2024,
    summary: 'Stepped terraces give every floor its own outdoor room, shaded by the level above.',
    specs: { floors: 'G+1', builtUpArea: '2,050 sq ft' },
    coverImage: image('houseWhiteCubic'),
    services: refs([
      'service-architecture',
      'service-vastu-compliant-planning',
      'service-site-supervision-project-management',
    ]),
    featured: false,
  },
]

// ---------------------------------------------------------------------------
// Articles: FICTIONAL demo content (bodies added in 2B.3)
// ---------------------------------------------------------------------------
const articles: SeedDocument[] = [
  {
    _id: 'demo-article-building-permission-bhopal',
    _type: 'article',
    title: 'Building permission in Bhopal: what to prepare before you apply',
    slug: slug('building-permission-in-bhopal-what-to-prepare'),
    excerpt:
      'A plain-language checklist of the drawings and documents to gather before applying, and the common gaps that cause delays.',
    coverImage: image('constructionRebar'),
    author: ref('author-studio'),
    category: ref('blog-category-approvals'),
    publishedAt: '2026-11-10T09:00:00+05:30',
    relatedServices: refs(['service-building-permission']),
  },
  {
    _id: 'demo-article-vastu-basics',
    _type: 'article',
    title: 'Vastu basics for a new home plan',
    slug: slug('vastu-basics-for-a-new-home-plan'),
    excerpt:
      'How the entrance, kitchen and bedrooms are usually approached in a Vastu-compliant plan, and how to balance Vastu with light and air.',
    coverImage: image('houseGatedFacade'),
    author: ref('author-studio'),
    category: ref('blog-category-planning'),
    publishedAt: '2026-10-28T09:00:00+05:30',
    relatedServices: refs(['service-vastu-compliant-planning']),
  },
  {
    _id: 'demo-article-summer-comfort',
    _type: 'article',
    title: "Designing for Bhopal's summers: shade, orientation and airflow",
    slug: slug('designing-for-bhopal-summers'),
    excerpt: 'Simple design decisions that keep a home cooler, from the direction of windows to the depth of a balcony.',
    coverImage: image('livingRoomModern'),
    author: ref('author-studio'),
    category: ref('blog-category-design'),
    publishedAt: '2026-10-14T09:00:00+05:30',
    relatedServices: refs(['service-climate-responsive-design']),
  },
]

// ---------------------------------------------------------------------------
// Homepage (singleton, page builder)
// ---------------------------------------------------------------------------
const home: SeedDocument = {
  _id: 'home',
  _type: 'home',
  seo: {
    title: 'Ideation Architect | Architects & Interior Designers in Bhopal',
    description:
      'Architecture, Vastu-compliant planning, interiors, approvals and site supervision for families building their home in Bhopal.',
  },
  sections: [
    {
      _key: 'hero',
      _type: 'hero',
      eyebrow: 'Architecture studio · Bhopal',
      heading: 'Create a home that defines who you are',
      emphasis: 'who you are',
      intro:
        'Architecture, Vastu-compliant planning and interiors for families building in Bhopal, from the first floor plan to the day you move in.',
      primaryCta: { label: 'Start your project', href: '/contact' },
      secondaryCta: { label: 'View projects', href: '/projects' },
      highlights: ['Residential architecture', 'Vastu-compliant planning', 'Approvals & site supervision'],
      image: image('houseTimberFacade'),
    },
    {
      _key: 'statement',
      _type: 'statement',
      eyebrow: 'The studio',
      text: 'We design homes for families building on their own plot in Bhopal: planned around Vastu, comfortable through every season, and practical to build.',
      emphasis: 'practical to build',
      link: { label: 'About the studio', href: '/about' },
    },
    {
      _key: 'projects',
      _type: 'projectsShowcase',
      eyebrow: 'Selected projects',
      title: 'Recent work',
      intro: 'Homes and interiors across Bhopal. Each project shows the plans, the photographs and the decisions behind them.',
      link: { label: 'All projects', href: '/projects' },
    },
    {
      _key: 'services',
      _type: 'servicesGrid',
      eyebrow: 'Services',
      title: 'One studio, from plot to possession',
      intro: 'Six services that cover every stage of building a home, from the first plan to the finished house.',
      link: { label: 'All services', href: '/services' },
    },
    {
      _key: 'why',
      _type: 'pillars',
      eyebrow: 'Why families choose us',
      title: 'Designed for the way homes are actually built in Bhopal',
      items: keyed([
        { icon: 'budget', title: 'Respect for your budget', text: 'Every design choice is weighed against what it costs to build.' },
        { icon: 'vastu', title: 'Vastu from the first line', text: 'Layouts follow Vastu from the start, never corrected at the end.' },
        { icon: 'climate', title: 'Made for the climate', text: 'Shade, cross-ventilation and monsoon detailing for Bhopal’s seasons.' },
        { icon: 'drawings', title: 'Drawings you can build from', text: 'Detailed working drawings, so your contractor builds what was designed.' },
      ]),
    },
    {
      _key: 'process',
      _type: 'processSteps',
      eyebrow: 'How we work',
      title: 'From first conversation to finished home',
      steps: keyed([
        { title: 'First conversation', text: 'Tell us about your family, your plot and your budget. We listen first.' },
        { title: 'Site visit and brief', text: 'We visit the plot and agree on what the home needs to do.' },
        { title: 'Design and Vastu layout', text: 'Floor plans and 3D elevations, refined with you until they feel right.' },
        { title: 'Approvals and drawings', text: 'Approval drawings and a full working-drawing set for your contractor.' },
        { title: 'Construction support', text: 'Site visits and coordination while your home is built.' },
      ]),
    },
    {
      _key: 'faq',
      _type: 'faqBlock',
      eyebrow: 'Questions',
      title: 'Questions families often ask',
      faqs: keyed([
        {
          question: 'Where do you work?',
          answer:
            'We are based in Bhopal and work with families in Bhopal and nearby areas. If your plot is further away, get in touch and we will let you know whether we can help.',
        },
        {
          question: 'Can you make my house Vastu-compliant?',
          answer:
            'Yes. Vastu-compliant planning is one of our core services. Vastu is considered from the first layout, alongside light, ventilation and room sizes.',
        },
        {
          question: 'Do you help with building permission?',
          answer: 'Yes. We prepare approval drawings and guide you through building permission and, where needed, TNCP approvals.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'Fees depend on the size of your home and the services you need. Once we understand your project, we share a clear proposal before any work begins.',
        },
        {
          question: 'How do we get started?',
          answer:
            'Send us a WhatsApp message, call, or fill in the enquiry form with a few details about your plot. We will get back to you to arrange a first conversation.',
        },
      ]),
    },
    {
      _key: 'journal',
      _type: 'articlesList',
      eyebrow: 'Articles',
      title: 'Practical advice for building your home',
      link: { label: 'All articles', href: '/blog' },
    },
    {
      _key: 'contact',
      _type: 'ctaBanner',
      eyebrow: 'Start your project',
      title: 'Planning a home in Bhopal?',
      text: "Tell us about your plot and what you have in mind. We'll help you work out the next step.",
      primaryCta: { label: 'Send an enquiry', href: '/contact' },
      showWhatsApp: true,
      showPhone: true,
    },
  ],
}

const withExtras = (documents: SeedDocument[], extras: Record<string, Record<string, unknown>>): SeedDocument[] =>
  documents.map((document) => ({ ...document, ...extras[document._id] }))

export const demoDocuments: readonly SeedDocument[] = [
  siteSettings,
  home,
  ...indexPages,
  ...pages,
  ...taxonomy,
  ...services,
  ...withExtras(projects, projectStories),
  ...withExtras(articles, articleBodies),
  ...demoImageAssets,
]
