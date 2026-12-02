import { defineArrayMember, defineField, defineType, type FieldDefinition } from 'sanity'

/** Reusable object, image and rich-text schema types matching the GROQ queries and seed data. */

export function imageField(name: string, title: string, extraFields: FieldDefinition[] = []) {
  return defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        description: 'Describe what is shown in the image for screen readers.',
      }),
      ...extraFields,
    ],
  })
}

export const linkType = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'href', title: 'Path or URL', type: 'string', validation: (r) => r.required() }),
  ],
})

export const seoType = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'SEO Title',
      type: 'string',
      description: 'Aim for under 60 characters.',
    }),
    defineField({
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Aim for 70–160 characters.',
    }),
    defineField({
      name: 'noindex',
      title: 'Hide from search engines (noindex)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})

export const calloutType = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 3, validation: (r) => r.required() }),
  ],
})

export const richTextContentType = defineType({
  name: 'richTextContent',
  title: 'Rich Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 2', value: 'h2' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [{ name: 'href', type: 'string', title: 'URL or path' }],
          },
        ],
      },
    }),
    defineArrayMember({ type: 'callout' }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
        defineField({ name: 'caption', title: 'Caption', type: 'string' }),
      ],
    }),
  ],
})

export const stepItemType = defineType({
  name: 'stepItem',
  title: 'Item',
  type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'text', title: 'Description', type: 'text', rows: 3 }),
  ],
})

export const faqItemType = defineType({
  name: 'faqItem',
  title: 'FAQ',
  type: 'object',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 4, validation: (r) => r.required() }),
  ],
})

export const pillarItemType = defineType({
  name: 'pillarItem',
  title: 'Pillar',
  type: 'object',
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: { list: ['budget', 'vastu', 'climate', 'drawings'] },
    }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'text', title: 'Description', type: 'text', rows: 3 }),
  ],
})

export const videoItemType = defineType({
  name: 'videoItem',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({ name: 'url', title: 'Video URL', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Title / caption', type: 'string' }),
  ],
})

export const socialLinkType = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: { list: ['instagram', 'facebook', 'pinterest', 'linkedin', 'youtube'] },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'url', title: 'URL', type: 'url', validation: (r) => r.required() }),
  ],
})

export const objectTypes = [
  linkType,
  seoType,
  calloutType,
  richTextContentType,
  stepItemType,
  faqItemType,
  pillarItemType,
  videoItemType,
  socialLinkType,
]
