/**
 * Cache tags (ARCHITECTURE §5, DECISIONS D-010).
 *
 * One tag per Sanity document type. Every query tags every type it reads, so a
 * publish of any document revalidates all pages that could show it.
 */
export const CONTENT_TYPES = [
  'siteSettings',
  'home',
  'indexPage',
  'page',
  'service',
  'project',
  'article',
  'author',
  'projectCategory',
  'blogCategory',
  'location',
  'redirect',
] as const

export type ContentType = (typeof CONTENT_TYPES)[number]

const contentTypeSet: ReadonlySet<string> = new Set(CONTENT_TYPES)

export function isContentType(value: unknown): value is ContentType {
  return typeof value === 'string' && contentTypeSet.has(value)
}

export function typeTag(type: ContentType): `type:${ContentType}` {
  return `type:${type}`
}
