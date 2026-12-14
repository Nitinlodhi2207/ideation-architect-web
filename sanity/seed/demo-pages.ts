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
    title: 'Ideation Architect: Privacy Policy',
    shortTitle: 'Privacy Policy',
    intro: 'Last updated: 14 December 2026.',
    slug: slug('privacy-policy'),
    sections: [
      {
        _key: 'text',
        _type: 'richText',
        body: blocks(
          { h2: 'About this policy' },
          'Ideation Architect ("we", "us") is an architecture and interior design practice based in Bhopal, Madhya Pradesh, India. This policy explains what personal information we collect when you visit our website, contact us, or submit an enquiry through our Facebook and Instagram lead forms, how we use it, and the choices you have. By using our website or submitting your details to us, you agree to this policy.',

          { h2: 'Information we collect' },
          { li: [{ text: 'Contact details: ', strong: true }, 'your name, phone number, email address and city or locality.'] },
          {
            li: [
              { text: 'Project details you choose to share: ', strong: true },
              'whether you own a plot, plot size, approximate construction budget, when you plan to start, and the service you want (architectural planning, interior design or Vastu and planning consultation).',
            ],
          },
          {
            li: [
              { text: 'Lead form answers: ', strong: true },
              'when you submit an Instant Form on Facebook or Instagram, Meta passes your answers to us. Meta handles that data under its own privacy policy as well.',
            ],
          },
          {
            li: [
              { text: 'Messages: ', strong: true },
              'WhatsApp messages, calls, emails and direct messages between you and us, with the time they were sent.',
            ],
          },
          {
            li: [
              { text: 'Files you send us: ', strong: true },
              'plot plans, site photographs, drawings and similar documents you share for a feasibility review.',
            ],
          },
          {
            li: [
              { text: 'Website data: ', strong: true },
              'your IP address, device and browser type and the pages you visit, collected through cookies and analytics tools.',
            ],
          },
          'We do not ask for Aadhaar or other government ID numbers, bank details or card numbers through our forms or website. Please do not send them to us.',

          { h2: 'How we use your information' },
          'We use your information to:',
          { li: 'reply to your enquiry and contact you by phone, WhatsApp or email;' },
          { li: 'assess your plot and requirements and prepare your free plot feasibility review, proposals and quotes;' },
          { li: 'deliver architectural planning, interior design and consultation services under an agreement with you;' },
          { li: 'keep a record of each enquiry and its status, so we can follow up and improve how we work;' },
          { li: 'measure and improve our website and advertising, including which ads lead to enquiries; and' },
          { li: 'meet our legal and tax obligations.' },
          'We contact you only about your enquiry or project. We do not sell your personal information.',

          { h2: 'Why we may process your information' },
          {
            parts: [
              'We process your information with your consent, which you give when you submit a form or message us, and where needed to provide the services you ask for or to meet legal duties under Indian law, including the Digital Personal Data Protection Act, 2023. You can withdraw your consent at any time, as set out under ',
              { text: 'Your rights', href: '/privacy-policy#your-rights' },
              '.',
            ],
          },

          { h2: 'Who we share it with' },
          'We share personal information only where it is needed, and only with:',
          {
            li: [
              { text: 'Meta Platforms (Facebook, Instagram and WhatsApp): ', strong: true },
              'to receive your lead form answers and to message you. To measure which ads work, we may also send Meta limited information about the outcome of an enquiry, such as whether it became a consultation, in encoded (hashed) form.',
            ],
          },
          {
            li: [
              { text: 'Service providers that work for us: ', strong: true },
              'cloud tools we use to store enquiry records and communicate with you (for example Google Workspace), and our website hosting and analytics providers. They may use your information only to provide their service to us.',
            ],
          },
          {
            li: [
              { text: 'Project consultants and contractors ', strong: true },
              'such as structural or MEP engineers, only when you have engaged us and only the details a project requires.',
            ],
          },
          {
            li: [
              { text: 'Authorities, ', strong: true },
              'where the law requires us to disclose information.',
            ],
          },

          { h2: 'Cookies and analytics' },
          'Our website may use cookies and similar technologies to make the site work, to understand how it is used and to measure advertising. You can block or delete cookies in your browser settings. Some parts of the site may not work properly if you do.',

          { h2: 'How long we keep your information' },
          'We keep enquiry details for up to 24 months after our last contact with you, unless you become a client. For clients, we keep project records for as long as the project and our legal, tax and professional obligations require. After that we delete or anonymise the information.',

          { h2: 'How we protect it' },
          'We limit access to team members who need it to respond to you or deliver your project, and we store records in access-controlled accounts. No method of storage or transmission is completely secure, so we cannot guarantee absolute security.',

          { h2: 'Your rights' },
          'You may at any time ask us to:',
          { li: 'tell you what personal information we hold about you and how we use it;' },
          { li: 'correct or update information that is inaccurate or incomplete;' },
          { li: 'erase your information, unless we must keep it by law;' },
          { li: 'stop contacting you, or withdraw the consent you gave us; and' },
          { li: 'respond to a complaint about how we handled your information.' },
          'You may also nominate another person to exercise these rights for you if you die or become unable to do so. To make a request, contact us using the details below. We will confirm your identity before acting on it.',

          { h2: 'Children' },
          'Our services are meant for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has given us information, contact us and we will delete it.',

          { h2: 'Links to other sites' },
          'Our website and social pages may link to Facebook, Instagram, WhatsApp and other third-party sites. Those sites have their own privacy policies, and we are not responsible for them.',

          { h2: 'Changes to this policy' },
          'We may update this policy from time to time. The date at the top shows when it was last changed. Continued use of our website or services after a change means you accept the updated policy.',

          { h2: 'Contact us' },
          'For any question about this policy, or to make a request about your personal information, contact Ideation Architect:',
          {
            li: [
              { text: 'Address: ', strong: true },
              '219, 2nd Floor, Akanksha Building, Near Vishal Mega Mart, MP Nagar Zone 1, Bhopal, Madhya Pradesh, India',
            ],
          },
          {
            li: [
              { text: 'Phone and WhatsApp: ', strong: true },
              { text: '+91 95895 48866', href: 'tel:+919589548866' },
            ],
          },
          {
            li: [
              { text: 'Email: ', strong: true },
              { text: 'ideationarchitect@gmail.com', href: 'mailto:ideationarchitect@gmail.com' },
            ],
          },
          {
            li: [
              { text: 'Instagram: ', strong: true },
              { text: '@ideation_architect', href: 'https://www.instagram.com/ideation_architect/' },
            ],
          },
          'We will acknowledge your request promptly and resolve it within a reasonable time, as the law requires.',
        ),
      },
    ],
    seo: {
      title: 'Privacy Policy',
      description: 'How Ideation Architect collects, uses, shares and protects personal information under our Privacy Policy.',
    },
  },
]
