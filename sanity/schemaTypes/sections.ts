import { defineArrayMember, defineField, defineType } from 'sanity'

import { imageField } from './objects'

/** Page-builder section types shared by `home`, `page` and `indexPage`. */

export const heroSection = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'emphasis', title: 'Emphasised phrase', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 3 }),
    defineField({ name: 'primaryCta', title: 'Primary button', type: 'link' }),
    defineField({ name: 'secondaryCta', title: 'Secondary button', type: 'link' }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    imageField('image', 'Hero image'),
  ],
})

export const statementSection = defineType({
  name: 'statement',
  title: 'Statement',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'text', title: 'Statement text', type: 'text', rows: 4, validation: (r) => r.required() }),
    defineField({ name: 'emphasis', title: 'Emphasised phrase', type: 'string' }),
    defineField({ name: 'link', title: 'Link', type: 'link' }),
  ],
})

export const richTextSection = defineType({
  name: 'richText',
  title: 'Rich Text',
  type: 'object',
  fields: [defineField({ name: 'body', title: 'Body', type: 'richTextContent' })],
})

export const imageTextSection = defineType({
  name: 'imageText',
  title: 'Image & Text',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'body', title: 'Body', type: 'richTextContent' }),
    defineField({
      name: 'imagePosition',
      title: 'Image position',
      type: 'string',
      options: { list: ['left', 'right'] },
      initialValue: 'right',
    }),
    defineField({ name: 'cta', title: 'Button / link', type: 'link' }),
    imageField('image', 'Image'),
  ],
})

export const pillarsSection = defineType({
  name: 'pillars',
  title: 'Pillars (Why choose us)',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({
      name: 'items',
      title: 'Pillars',
      type: 'array',
      of: [defineArrayMember({ type: 'pillarItem' })],
    }),
  ],
})

export const featureListSection = defineType({
  name: 'featureList',
  title: 'Feature List',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 2 }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [defineArrayMember({ type: 'stepItem' })],
    }),
  ],
})

export const servicesGridSection = defineType({
  name: 'servicesGrid',
  title: 'Services Grid',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 2 }),
    defineField({ name: 'link', title: 'All-services link', type: 'link' }),
    defineField({
      name: 'services',
      title: 'Selected services (leave empty to show all)',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })],
    }),
  ],
})

export const projectsShowcaseSection = defineType({
  name: 'projectsShowcase',
  title: 'Projects Showcase',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 2 }),
    defineField({ name: 'link', title: 'All-projects link', type: 'link' }),
    defineField({
      name: 'projects',
      title: 'Selected projects (leave empty to show featured)',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
    }),
  ],
})

export const processStepsSection = defineType({
  name: 'processSteps',
  title: 'Process Steps',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 2 }),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [defineArrayMember({ type: 'stepItem' })],
    }),
  ],
})

export const faqBlockSection = defineType({
  name: 'faqBlock',
  title: 'FAQ Block',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 2 }),
    defineField({
      name: 'faqs',
      title: 'Questions & Answers',
      type: 'array',
      of: [defineArrayMember({ type: 'faqItem' })],
    }),
  ],
})

export const articlesListSection = defineType({
  name: 'articlesList',
  title: 'Articles List',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'link', title: 'All-articles link', type: 'link' }),
    defineField({
      name: 'articles',
      title: 'Selected articles (leave empty for latest 3)',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'article' }] })],
    }),
  ],
})

export const ctaBannerSection = defineType({
  name: 'ctaBanner',
  title: 'CTA Banner',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
    defineField({ name: 'primaryCta', title: 'Primary button', type: 'link' }),
    defineField({ name: 'showWhatsApp', title: 'Show WhatsApp button', type: 'boolean', initialValue: true }),
    defineField({ name: 'showPhone', title: 'Show Phone button', type: 'boolean', initialValue: true }),
  ],
})

export const sectionTypes = [
  heroSection,
  statementSection,
  richTextSection,
  imageTextSection,
  pillarsSection,
  featureListSection,
  servicesGridSection,
  projectsShowcaseSection,
  processStepsSection,
  faqBlockSection,
  articlesListSection,
  ctaBannerSection,
]

export const sectionArrayMembers = sectionTypes.map((section) => defineArrayMember({ type: section.name }))
