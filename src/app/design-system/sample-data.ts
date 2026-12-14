import { demoImages } from '@studio/seed/images'

import type { ContactInfo, NavLinkItem, SocialLink } from '@/types/site'

/**
 * SAMPLE CONTENT for the design-system preview only. Business details are the
 * agreed placeholders (DECISIONS C-001); service summaries paraphrase the
 * services named in the brief and research report; projects are fictional samples.
 */

export const sampleNav: NavLinkItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Articles', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const sampleCta: NavLinkItem = { label: 'Start your project', href: '/contact' }

export const sampleContact: ContactInfo = {
  phone: '+91 95895 48866',
  whatsapp: '+91 95895 48866',
  email: 'Info@ideationarchitect.in',
  addressLines: [
    'Second Floor, Aakansha Building, 219, Near Vishal Mega Mart, ZONE 01, Maharana Pratap Nagar',
    'Bhopal, Madhya Pradesh 462011',
  ],
  hours: '[Placeholder] Mon–Sat, 10:00–19:00',
}

export const sampleSocials: SocialLink[] = [
  { platform: 'linkedin', url: 'https://www.linkedin.com/company/ideation-architectt/' },
  { platform: 'instagram', url: 'https://www.instagram.com/ideation_architect/' },
  { platform: 'facebook', url: 'https://www.facebook.com/p/Ideation-Architect-61580131855469/' },
  { platform: 'youtube', url: 'https://www.youtube.com/@IdeationArchitect' },
]

export const sampleServices = [
  {
    title: 'Architecture',
    href: '/services/architecture',
    summary: 'Complete house design: floor plans, 3D elevations and working drawings your contractor can build from.',
  },
  {
    title: 'Vastu-compliant planning',
    href: '/services/vastu-compliant-planning',
    summary: 'Layouts organised around Vastu principles, without giving up daylight, ventilation or modern living.',
  },
  {
    title: 'Interior design',
    href: '/services/interior-design',
    summary: 'Interiors planned together with the architecture, so finishes, furniture and lighting feel like one home.',
  },
  {
    title: 'Climate-responsive design',
    href: '/services/climate-responsive-design',
    summary: 'Orientation, shading and cross-ventilation planned for hot summers and heavy monsoon rain.',
  },
  {
    title: 'Building permission',
    href: '/services/building-permission',
    summary: 'Drawings and documents prepared for building permission and TNCP approvals, with guidance at each step.',
  },
  {
    title: 'Site supervision & PMC',
    href: '/services/site-supervision-project-management',
    summary: 'Regular site visits and coordination, so construction follows the drawings and decisions are made on time.',
  },
] as const

export const sampleProjects = [
  {
    title: 'House with a Timber Court',
    href: '/projects/house-with-a-timber-court',
    category: 'Residential',
    location: 'Kolar Road, Bhopal',
    facts: ['G+1', '2,400 sq ft'],
    image: demoImages.houseDusk,
  },
  {
    title: 'Terrace House',
    href: '/projects/terrace-house',
    category: 'Residential',
    location: 'Arera Colony, Bhopal',
    facts: ['G+2', '3,100 sq ft'],
    image: demoImages.houseWhiteCubic,
    isRender: true,
  },
  {
    title: 'Family Living Room',
    href: '/projects/family-living-room',
    category: 'Interior',
    location: 'Hoshangabad Road, Bhopal',
    facts: ['Interior', '650 sq ft'],
    image: demoImages.livingRoomWarm,
  },
] as const

export const sampleServiceOptions = sampleServices.map((service) => ({
  value: service.href.split('/').pop() ?? service.title,
  label: service.title,
}))
