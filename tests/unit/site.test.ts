import { describe, expect, it } from 'vitest'

import { resolveIndexable } from '@/lib/indexing'
import { absoluteUrl, isPlaceholder, resolveSiteUrl } from '@/lib/site'

describe('indexing gate', () => {
  it.each([
    ['true', 'production', true],
    ['TRUE', 'production', true],
    ['true', 'preview', false],
    ['true', 'development', false],
    ['true', undefined, false],
    ['false', 'production', false],
    ['', 'production', false],
    [undefined, 'production', false],
  ])('flag=%s env=%s → %s', (indexableFlag, vercelEnv, expected) => {
    expect(resolveIndexable({ indexableFlag, vercelEnv })).toBe(expected)
  })
})

describe('site URL', () => {
  it('prefers the configured URL and strips trailing slashes', () => {
    expect(resolveSiteUrl('https://www.example.com/', 'preview.vercel.app')).toBe('https://www.example.com')
  })
  it('falls back to the Vercel deployment URL, then localhost', () => {
    expect(resolveSiteUrl(undefined, 'my-app-git-x.vercel.app')).toBe('https://my-app-git-x.vercel.app')
    expect(resolveSiteUrl(undefined, undefined)).toBe('http://localhost:3000')
  })
})

describe('absoluteUrl (canonical URLs)', () => {
  const origin = 'https://www.example.com'
  it.each([
    ['/', 'https://www.example.com/'],
    ['', 'https://www.example.com/'],
    ['/services/architecture', 'https://www.example.com/services/architecture'],
    ['services/architecture/', 'https://www.example.com/services/architecture'],
    ['/blog?page=2#top', 'https://www.example.com/blog'],
  ])('%s → %s', (path, expected) => {
    expect(absoluteUrl(path, origin)).toBe(expected)
  })
})

describe('isPlaceholder', () => {
  it.each([
    [undefined, true],
    [null, true],
    ['', true],
    ['   ', true],
    ['[Placeholder] 12 Example Road, Bhopal', true],
    ['[ placeholder ]', true],
    ['hello@example.com', true],
    ['info@EXAMPLE.org', true],
    ['+91 00000 00000', true],
    ['00000 00000', true],
    ['910000000000', true],
  ])('%s is a placeholder', (value, expected) => {
    expect(isPlaceholder(value)).toBe(expected)
  })

  it.each([
    ['Ideation Architect'],
    ['+91 98765 43210'],
    ['studio@ideationarchitect.in'],
    ['Kolar Road, Bhopal'],
  ])('%s is real content', (value) => {
    expect(isPlaceholder(value)).toBe(false)
  })
})
