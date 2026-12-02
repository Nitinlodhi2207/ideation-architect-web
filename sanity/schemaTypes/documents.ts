import { defineArrayMember, defineField, defineType } from 'sanity'

import { imageField } from './objects'
import { sectionArrayMembers } from './sections'

const slugField = (source: string) =>
  defineField({
    name: 'slug',
    title: 'Slug',
    type: 'slug',
    options: { source },
    validation: (r) => r.required(),
  })

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'brandName', title: 'Brand name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'description', title: 'Site description', type: 'text', rows: 3 }),
    defineField({
      name: 'contact',
      title: 'Contact details',
      type: 'object',
      fields: [
        defineField({ name: 'phone', title: 'Phone', type: 'string' }),
        defineField({ name: 'whatsapp', title: 'WhatsApp number', type: 'string' }),
        defineField({ name: 'email', title: 'Email', type: 'string' }),
        defineField({
          name: 'address',
          title: 'Address',
          type: 'object',
          fields: [
            defineField({ name: 'street', title: 'Street', type: 'string' }),
            defineField({ name: 'locality', title: 'Locality', type: 'string' }),
            defineField({ name: 'city', title: 'City', type: 'string' }),
            defineField({ name: 'state', title: 'State', type: 'string' }),
            defineField({ name: 'postalCode', title: 'Postal code', type: 'string' }),
          ],
        }),
        defineField({ name: 'hours', title: 'Hours', type: 'string' }),
        defineField({ name: 'mapUrl', title: 'Google Maps URL', type: 'url' }),
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
    }),
    defineField({
      name: 'mainNav',
      title: 'Main navigation',
      type: 'array',
      of: [defineArrayMember({ type: 'link' })],
    }),
    defineField({ name: 'headerCta', title: 'Header CTA button', type: 'link' }),
    defineField({
      name: 'footer',
      title: 'Footer links',
      type: 'object',
      fields: [
        defineField({
          name: 'studioLinks',
          title: 'Studio links',
          type: 'array',
          of: [defineArrayMember({ type: 'link' })],
        }),
        defineField({
          name: 'legalLinks',
          title: 'Legal links',
          type: 'array',
          of: [defineArrayMember({ type: 'link' })],
        }),
      ],
    }),
    defineField({
      name: 'areasServed',
      title: 'Areas served',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'location' }] })],
    }),
  ],
})

export const homeType = defineType({
  name: 'home',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({ name: 'sections', title: 'Sections', type: 'array', of: sectionArrayMembers }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
})

export const indexPageType = defineType({
  name: 'indexPage',
  title: 'Index Page',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 3 }),
    defineField({ name: 'sections', title: 'Sections', type: 'array', of: sectionArrayMembers }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
})

export const pageType = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'shortTitle', title: 'Short title (breadcrumbs)', type: 'string' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 3 }),
    slugField('title'),
    defineField({ name: 'sections', title: 'Sections', type: 'array', of: sectionArrayMembers }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
})

export const serviceType = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    slugField('title'),
    defineField({ name: 'displayOrder', title: 'Display order', type: 'number' }),
    defineField({ name: 'shortDescription', title: 'Short description', type: 'text', rows: 3 }),
    imageField('heroImage', 'Hero image'),
    defineField({ name: 'overviewHeading', title: 'Overview heading', type: 'string' }),
    defineField({ name: 'overview', title: 'Overview', type: 'richTextContent' }),
    defineField({
      name: 'atAGlance',
      title: 'At a glance',
      type: 'object',
      fields: [
        defineField({ name: 'idealFor', title: 'Ideal for', type: 'string' }),
        defineField({ name: 'youReceive', title: 'You receive', type: 'string' }),
        defineField({ name: 'whenToStart', title: 'When to start', type: 'string' }),
      ],
    }),
    defineField({
      name: 'deliverables',
      title: 'Deliverables',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [defineArrayMember({ type: 'stepItem' })],
    }),
    defineField({
      name: 'process',
      title: 'Process steps',
      type: 'array',
      of: [defineArrayMember({ type: 'stepItem' })],
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [defineArrayMember({ type: 'faqItem' })],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
})

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    slugField('title'),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'projectCategory' }],
    }),
    defineField({
      name: 'location',
      title: 'City / Location',
      type: 'reference',
      to: [{ type: 'location' }],
    }),
    defineField({ name: 'locality', title: 'Locality / neighbourhood', type: 'string' }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['completed', 'under-construction', 'concept'] },
    }),
    defineField({ name: 'year', title: 'Year', type: 'number' }),
    defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 3 }),
    defineField({
      name: 'specs',
      title: 'Specifications',
      type: 'object',
      fields: [
        defineField({ name: 'plotArea', title: 'Plot area', type: 'string' }),
        defineField({ name: 'builtUpArea', title: 'Built-up area', type: 'string' }),
        defineField({ name: 'floors', title: 'Floors', type: 'string' }),
        defineField({ name: 'facing', title: 'Facing', type: 'string' }),
        defineField({ name: 'duration', title: 'Duration', type: 'string' }),
      ],
    }),
    imageField('coverImage', 'Cover image'),
    defineField({
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
            defineField({
              name: 'isRender',
              title: '3D render (not a site photograph)',
              type: 'boolean',
              initialValue: false,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'videos',
      title: 'Videos / reels',
      type: 'array',
      of: [defineArrayMember({ type: 'videoItem' })],
    }),
    defineField({ name: 'body', title: 'Project story', type: 'richTextContent' }),
    defineField({
      name: 'services',
      title: 'Services provided',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })],
    }),
    defineField({ name: 'featured', title: 'Featured on homepage', type: 'boolean', initialValue: false }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
})

export const articleType = defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    slugField('title'),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3 }),
    imageField('coverImage', 'Cover image'),
    defineField({ name: 'author', title: 'Author', type: 'reference', to: [{ type: 'author' }] }),
    defineField({ name: 'category', title: 'Category', type: 'reference', to: [{ type: 'blogCategory' }] }),
    defineField({ name: 'publishedAt', title: 'Published at', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'updatedAt', title: 'Updated at', type: 'datetime' }),
    defineField({ name: 'body', title: 'Body', type: 'richTextContent' }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [defineArrayMember({ type: 'faqItem' })],
    }),
    defineField({
      name: 'relatedServices',
      title: 'Related services',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })],
    }),
    defineField({
      name: 'relatedProjects',
      title: 'Related projects',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
})

export const authorType = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    slugField('name'),
    defineField({ name: 'role', title: 'Role', type: 'string' }),
    defineField({ name: 'bio', title: 'Bio', type: 'text', rows: 3 }),
    imageField('image', 'Photo'),
  ],
})

export const projectCategoryType = defineType({
  name: 'projectCategory',
  title: 'Project Category',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    slugField('title'),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
  ],
})

export const blogCategoryType = defineType({
  name: 'blogCategory',
  title: 'Blog Category',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    slugField('title'),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
  ],
})

export const locationType = defineType({
  name: 'location',
  title: 'Location',
  type: 'document',
  fields: [
    defineField({ name: 'city', title: 'City', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'state', title: 'State', type: 'string' }),
    slugField('city'),
    defineField({ name: 'isServiceArea', title: 'Active service area', type: 'boolean', initialValue: true }),
    defineField({ name: 'notes', title: 'Notes', type: 'text', rows: 2 }),
  ],
})

export const documentTypes = [
  siteSettingsType,
  homeType,
  indexPageType,
  pageType,
  serviceType,
  projectType,
  articleType,
  authorType,
  projectCategoryType,
  blogCategoryType,
  locationType,
]
