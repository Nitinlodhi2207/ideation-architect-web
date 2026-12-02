import type { PortableTextBlock } from 'next-sanity'

/**
 * Result types for the GROQ queries in src/lib/sanity/queries.ts.
 * Hand-written for Phase 2B; replaced by Sanity TypeGen output once the
 * schemas exist (Phase 3). Every field is nullable, as GROQ returns null for
 * anything an editor has not filled in.
 */

export interface ImageResult {
  url: string | null
  alt: string | null
  width: number | null
  height: number | null
}

export interface LinkResult {
  label: string | null
  href: string | null
}

export interface ServiceCardResult {
  title: string | null
  slug: string | null
  shortDescription: string | null
  image: ImageResult | null
}

export interface ProjectCardResult {
  title: string | null
  slug: string | null
  category: string | null
  location: string | null
  year: number | null
  floors: string | null
  builtUpArea: string | null
  image: ImageResult | null
  videos: VideoResult[] | null
}

/** A reel or hosted video link attached to a project (Instagram, YouTube, Vimeo or a video file). */
export interface VideoResult {
  _key: string
  url: string | null
  title: string | null
}

export interface ArticleCardResult {
  title: string | null
  slug: string | null
  excerpt: string | null
  publishedAt: string | null
  category: string | null
  image: ImageResult | null
}

export interface StepResult {
  _key: string
  title: string | null
  text: string | null
}

export interface FaqResult {
  _key: string
  question: string | null
  answer: string | null
}

export interface SeoResult {
  title?: string | null
  description?: string | null
}

// --- Site layout -----------------------------------------------------------

export interface ContactResult {
  phone?: string | null
  whatsapp?: string | null
  email?: string | null
  address?: {
    street?: string | null
    locality?: string | null
    city?: string | null
    state?: string | null
    postalCode?: string | null
  } | null
  hours?: string | null
  mapUrl?: string | null
}

export interface SiteLayoutResult {
  settings: {
    brandName: string | null
    tagline: string | null
    description: string | null
    contact: ContactResult | null
    socialLinks: Array<{ platform: string | null; url: string | null }> | null
    mainNav: LinkResult[] | null
    headerCta: LinkResult | null
    studioLinks: LinkResult[] | null
    legalLinks: LinkResult[] | null
  } | null
  services: Array<{ title: string | null; slug: string | null }>
}

// --- Homepage sections -----------------------------------------------------

interface SectionBase<T extends string> {
  _key: string
  _type: T
}

export type HeroSectionResult = SectionBase<'hero'> & {
  eyebrow: string | null
  heading: string | null
  emphasis: string | null
  intro: string | null
  primaryCta: LinkResult | null
  secondaryCta: LinkResult | null
  highlights: string[] | null
  image: ImageResult | null
}

export type ImageTextSectionResult = SectionBase<'imageText'> & {
  eyebrow: string | null
  title: string | null
  body: PortableTextBlock[] | null
  imagePosition: 'left' | 'right' | null
  cta: LinkResult | null
  image: ImageResult | null
}

export type StatementSectionResult = SectionBase<'statement'> & {
  eyebrow: string | null
  text: string | null
  emphasis: string | null
  link: LinkResult | null
}

export type RichTextSectionResult = SectionBase<'richText'> & { body: PortableTextBlock[] | null }

export type PillarsSectionResult = SectionBase<'pillars'> & {
  eyebrow: string | null
  title: string | null
  items: Array<StepResult & { icon: string | null }> | null
}

export type FeatureListSectionResult = SectionBase<'featureList'> & {
  eyebrow: string | null
  title: string | null
  intro: string | null
  items: StepResult[] | null
}

export type ServicesGridSectionResult = SectionBase<'servicesGrid'> & {
  eyebrow: string | null
  title: string | null
  intro: string | null
  link: LinkResult | null
  services: ServiceCardResult[] | null
}

export type ProjectsShowcaseSectionResult = SectionBase<'projectsShowcase'> & {
  eyebrow: string | null
  title: string | null
  intro: string | null
  link: LinkResult | null
  projects: ProjectCardResult[] | null
}

export type ProcessStepsSectionResult = SectionBase<'processSteps'> & {
  eyebrow: string | null
  title: string | null
  intro: string | null
  steps: StepResult[] | null
}

export type FaqSectionResult = SectionBase<'faqBlock'> & {
  eyebrow: string | null
  title: string | null
  intro: string | null
  faqs: FaqResult[] | null
}

export type ArticlesListSectionResult = SectionBase<'articlesList'> & {
  eyebrow: string | null
  title: string | null
  link: LinkResult | null
  articles: ArticleCardResult[] | null
}

export type CtaBannerSectionResult = SectionBase<'ctaBanner'> & {
  eyebrow: string | null
  title: string | null
  text: string | null
  primaryCta: LinkResult | null
  showWhatsApp: boolean | null
  showPhone: boolean | null
}

export type SectionResult =
  | HeroSectionResult
  | StatementSectionResult
  | RichTextSectionResult
  | ImageTextSectionResult
  | FeatureListSectionResult
  | PillarsSectionResult
  | ServicesGridSectionResult
  | ProjectsShowcaseSectionResult
  | ProcessStepsSectionResult
  | FaqSectionResult
  | ArticlesListSectionResult
  | CtaBannerSectionResult

export interface HomeResult {
  seo: SeoResult | null
  sections: SectionResult[] | null
}

// --- Pages -----------------------------------------------------------------

export interface IndexPageResult {
  eyebrow: string | null
  title: string | null
  intro: string | null
  seo: SeoResult | null
  sections: SectionResult[] | null
}

export interface PageResult extends IndexPageResult {
  /** Short name for breadcrumbs when the title is a sentence. */
  shortTitle: string | null
  slug: string | null
}

// --- Project ---------------------------------------------------------------

export interface GalleryImageResult {
  _key: string
  url: string | null
  alt: string | null
  caption: string | null
  isRender: boolean | null
}

export interface ProjectResult {
  _id: string
  title: string | null
  slug: string | null
  category: string | null
  location: string | null
  status: string | null
  year: number | null
  summary: string | null
  specs: {
    floors?: string | null
    builtUpArea?: string | null
    plotArea?: string | null
    facing?: string | null
    duration?: string | null
  } | null
  videos: VideoResult[] | null
  seo: SeoResult | null
  body: PortableTextBlock[] | null
  image: ImageResult | null
  gallery: GalleryImageResult[] | null
  services: Array<{ title: string | null; slug: string | null } | null> | null
  sameCategory: ProjectCardResult[]
  others: ProjectCardResult[]
}

// --- Article ---------------------------------------------------------------

export interface ArticleResult {
  _id: string
  title: string | null
  slug: string | null
  excerpt: string | null
  publishedAt: string | null
  updatedAt: string | null
  seo: SeoResult | null
  category: string | null
  author: { name: string | null; role: string | null } | null
  body: PortableTextBlock[] | null
  faqs: FaqResult[] | null
  image: ImageResult | null
  relatedServices: Array<ServiceCardResult | null> | null
  relatedProjects: Array<ProjectCardResult | null> | null
  moreArticles: ArticleCardResult[]
}

// --- Service ---------------------------------------------------------------

export interface ServiceResult {
  _id: string
  title: string | null
  slug: string | null
  shortDescription: string | null
  /** Question-style heading for the overview (AEO), e.g. "What is Vastu-compliant planning?" */
  overviewHeading: string | null
  overview: PortableTextBlock[] | null
  atAGlance: { idealFor?: string | null; youReceive?: string | null; whenToStart?: string | null } | null
  deliverables: string[] | null
  benefits: StepResult[] | null
  process: StepResult[] | null
  faqs: FaqResult[] | null
  seo: SeoResult | null
  image: ImageResult | null
  relatedProjects: ProjectCardResult[]
  otherServices: Array<{ title: string | null; slug: string | null; shortDescription: string | null }>
}
