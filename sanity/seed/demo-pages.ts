import { blocks, image, keyed, type SeedDocument, slug } from './helpers'

/**
 * Index pages (singletons for /services, /projects, /blog, /contact) and
 * standalone pages (About, Privacy). Real documents with DRAFT copy for client
 * review, so they carry no demo- prefix (DECISIONS D-041).
 */

const contactBand = {
  _key: 'contact',
  _type: 'ctaBanner',
  eyebrow: 'Start your project',
  title: 'Planning a home in Bhopal?',
  text: "Tell us about your plot and what you have in mind. We'll help you work out the next step.",
  primaryCta: { label: 'Send an enquiry', href: '/contact' },
  showWhatsApp: true,
  showPhone: true,
}

export const indexPages: SeedDocument[] = [
  {
    _id: 'index-services',
    _type: 'indexPage',
    eyebrow: 'Services',
    title: 'Everything a new home needs, in one place',
    intro: 'From the first floor plan to the last site visit. Choose a service to see what it includes and how it works.',
    sections: [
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
        title: 'Choosing a service',
        faqs: keyed([
          {
            question: 'Which service should I start with?',
            answer:
              'If you have a plot and are planning a new house, start with architecture or Vastu-compliant planning. If your design is ready, building permission is usually next.',
          },
          {
            question: 'I am not sure what I need. What should I do?',
            answer: 'Tell us where your project stands, in a message or a call, and we will suggest which service fits.',
          },
        ]),
      },
      contactBand,
    ],
    seo: {
      title: 'Architecture & Interior Design Services in Bhopal',
      description:
        'House design, Vastu-compliant planning, interiors, climate-responsive design, building permission help and site supervision in Bhopal.',
    },
  },
  {
    _id: 'index-projects',
    _type: 'indexPage',
    eyebrow: 'Projects',
    title: 'Homes and interiors',
    intro: 'Browse by type, or open a project to see the photographs and the thinking behind it.',
    sections: [contactBand],
    seo: { title: 'Projects', description: 'Residential and interior projects by Ideation Architect, Bhopal.' },
  },
  {
    _id: 'index-blog',
    _type: 'indexPage',
    eyebrow: 'Articles',
    title: 'Practical advice for building your home',
    intro: 'Plain-language guides to planning, approvals and design for families building in and around Bhopal.',
    sections: [contactBand],
    seo: { title: 'Articles', description: 'Plain-language guides to planning, approvals and home design in Bhopal.' },
  },
  {
    _id: 'index-contact',
    _type: 'indexPage',
    eyebrow: 'Contact',
    title: 'Tell us about your project',
    intro: 'Call or message us, or send a few details and we will get back to you.',
    seo: {
      title: 'Contact',
      description: 'Contact Ideation Architect in Bhopal by phone, WhatsApp, email or the project enquiry form.',
    },
  },
]

export const pages: SeedDocument[] = [
  {
    _id: 'page-about',
    _type: 'page',
    eyebrow: 'About',
    title: 'A Bhopal studio for families building their own home',
    shortTitle: 'About',
    intro: 'We design practical, Vastu-compliant homes and stay involved until they are built.',
    slug: slug('about'),
    sections: [
      {
        _key: 'story',
        _type: 'imageText',
        eyebrow: 'The studio',
        title: 'Design that can actually be built',
        body: blocks(
          'A good house plan has to work twice: for the family who will live in it, and for the contractor who has to build it.',
          'That is why we spend as much care on working drawings, approvals and site visits as we do on the first sketch.',
        ),
        image: image('houseTimberFacade'),
        imagePosition: 'right',
      },
      {
        _key: 'values',
        _type: 'featureList',
        eyebrow: 'What matters to us',
        title: 'How we make decisions',
        items: keyed([
          { title: 'Your family first', text: 'We begin with how you live, then design the rooms around it.' },
          { title: 'Respect for the budget', text: 'Choices are weighed against what they cost to build.' },
          { title: 'Vastu from the start', text: 'Considered in the first layout, not corrected at the end.' },
          { title: 'Made for the climate', text: 'Shade, breeze and rain shape the design.' },
        ]),
      },
      {
        _key: 'principal',
        _type: 'imageText',
        eyebrow: 'Principal architect',
        title: 'Sahid Khan',
        body: blocks(
          '[Placeholder] Biography, education and registration details to be supplied by the client.',
        ),
        imagePosition: 'left',
      },
      {
        _key: 'services',
        _type: 'servicesGrid',
        eyebrow: 'Services',
        title: 'What we can help with',
        link: { label: 'All services', href: '/services' },
      },
      contactBand,
    ],
    seo: {
      title: 'About the Studio',
      description: 'Ideation Architect is an architecture and interior design studio in Bhopal designing homes for families.',
    },
  },
  {
    _id: 'page-privacy-policy',
    _type: 'page',
    eyebrow: 'Legal',
    title: 'Privacy policy',
    intro: '[Placeholder] Draft outline. The final wording needs the client’s approval before launch.',
    slug: slug('privacy-policy'),
    sections: [
      {
        _key: 'text',
        _type: 'richText',
        body: blocks(
          { h2: 'What we collect' },
          '[Placeholder] The details you enter in our enquiry form, such as your name, phone number, email and information about your project.',
          { h2: 'How we use it' },
          '[Placeholder] To reply to your enquiry and discuss your project.',
          { h2: 'Who can see it' },
          '[Placeholder] Our team, and the email and customer-management services we use to handle enquiries.',
          { h2: 'Your choices' },
          '[Placeholder] How to ask for your information to be corrected or deleted, and who to contact.',
        ),
      },
    ],
    seo: { title: 'Privacy Policy', description: 'How Ideation Architect handles the information you share with us.' },
  },
]
