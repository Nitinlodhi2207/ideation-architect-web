import { describe, expect, it } from 'vitest'

import { SITE_IDENTITY_QUERY } from '@/lib/sanity/queries'
import { queryLocalDataset } from '@/lib/sanity/local-dataset'
import { CONTENT_TYPES, isContentType, typeTag } from '@/lib/sanity/tags'

describe('local demo dataset (groq-js)', () => {
  it('answers the site identity query from the bundled demo content', async () => {
    const result = await queryLocalDataset<{ brandName: string; tagline: string } | null>(SITE_IDENTITY_QUERY)
    expect(result?.brandName).toBe('Ideation Architect')
    expect(result?.tagline).toBeTruthy()
  })

  it('supports query parameters and excludes drafts like the real API', async () => {
    const dataset = [
      { _id: 'demo-service-a', _type: 'service', title: 'Published', slug: { current: 'a' } },
      { _id: 'drafts.demo-service-a', _type: 'service', title: 'Draft', slug: { current: 'a' } },
    ]
    const query = `*[_type == "service" && slug.current == $slug && !(_id in path("drafts.**"))][0].title`
    await expect(queryLocalDataset<string>(query, { slug: 'a' }, dataset)).resolves.toBe('Published')
  })
})

describe('cache tags', () => {
  it('creates one tag per document type', () => {
    expect(typeTag('service')).toBe('type:service')
    expect(new Set(CONTENT_TYPES.map(typeTag)).size).toBe(CONTENT_TYPES.length)
  })

  it('recognises only website content types', () => {
    expect(isContentType('article')).toBe(true)
    expect(isContentType('sanity.imageAsset')).toBe(false)
    expect(isContentType(42)).toBe(false)
  })
})
