import { describe, expect, it } from 'vitest'

import { headingId } from '@/components/portable-text/RichText'
import { instagramUrl, isDemoDocument, parseVideo, projectStatusLabel, readingMinutes, youtubeId } from '@/lib/content/derive'
import { toStaticParams } from '@/lib/content/pages'
import type { ArticleResult, IndexPageResult, PageResult, ProjectResult } from '@/lib/content/types'
import { queryLocalDataset } from '@/lib/sanity/local-dataset'
import {
  ARTICLE_QUERY,
  ARTICLES_QUERY,
  INDEX_PAGE_QUERY,
  PAGE_QUERY,
  PAGE_SLUGS_QUERY,
  PROJECT_QUERY,
  PROJECTS_QUERY,
  SERVICES_QUERY,
} from '@/lib/sanity/queries'
import { blocks } from '@studio/seed/helpers'

describe('page queries', () => {
  it.each(['index-services', 'index-projects', 'index-blog', 'index-contact'])('finds %s', async (id) => {
    const page = await queryLocalDataset<IndexPageResult>(INDEX_PAGE_QUERY, { id })
    expect(page.title).toBeTruthy()
    expect(page.seo?.description).toBeTruthy()
  })

  it('finds standalone pages with resolved sections', async () => {
    expect(await queryLocalDataset<string[]>(PAGE_SLUGS_QUERY)).toEqual(['about', 'privacy-policy'])
    const about = await queryLocalDataset<PageResult>(PAGE_QUERY, { slug: 'about' })
    expect(about.sections?.map((s) => s._type)).toEqual(['imageText', 'featureList', 'imageText', 'servicesGrid', 'ctaBanner'])
    const privacy = await queryLocalDataset<PageResult>(PAGE_QUERY, { slug: 'privacy-policy' })
    expect(privacy.title).toBe('Ideation Architect: Privacy Policy')
    expect(privacy.intro).toBe('Last updated: 14 December 2026.')
    const privacyBody = (privacy.sections?.[0] as unknown as { body: Array<{ style?: string; children?: Array<{ text?: string }> }> }).body
    expect(privacyBody.length).toBeGreaterThan(30)
    const headings = privacyBody.filter((b) => b.style === 'h2').map((b) => b.children?.[0]?.text)
    expect(headings).toContain('About this policy')
    expect(headings).toContain('Contact us')
  })

  it('returns a project with gallery, services and related projects that exclude itself', async () => {
    const project = await queryLocalDataset<ProjectResult>(PROJECT_QUERY, { slug: 'house-with-a-timber-court' })
    expect(project.gallery?.every((image) => image.url && image.alt)).toBe(true)
    expect(project.services?.map((s) => s?.slug)).toContain('interior-design')
    expect(project.sameCategory.every((p) => p.category === 'Residential')).toBe(true)
    for (const item of [...project.sameCategory, ...project.others]) expect(item.slug).not.toBe(project.slug)
  })

  it('returns an article with author, body and other articles', async () => {
    const article = await queryLocalDataset<ArticleResult>(ARTICLE_QUERY, { slug: 'vastu-basics-for-a-new-home-plan' })
    expect(article.author?.name).toBe('Ideation Architect')
    expect(article.body?.length).toBeGreaterThan(5)
    expect(article.moreArticles).toHaveLength(2)
    expect(article.relatedServices?.[0]?.slug).toBe('vastu-compliant-planning')
  })

  it('returns empty lists, not errors, when a collection is empty', async () => {
    for (const query of [SERVICES_QUERY, PROJECTS_QUERY, ARTICLES_QUERY]) {
      await expect(queryLocalDataset(query, {}, [])).resolves.toEqual([])
    }
  })
})

describe('static params', () => {
  it('never returns an empty list (Cache Components rejects it)', () => {
    expect(toStaticParams([])).toEqual([{ slug: '__none__' }])
    expect(toStaticParams(['a', 'b'])).toEqual([{ slug: 'a' }, { slug: 'b' }])
  })
})

describe('derived values', () => {
  it.each([
    ['https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'aqz-KE-bpKQ'],
    ['https://youtu.be/aqz-KE-bpKQ?t=10', 'aqz-KE-bpKQ'],
    ['https://www.youtube.com/shorts/aqz-KE-bpKQ', 'aqz-KE-bpKQ'],
    ['https://m.youtube.com/watch?v=aqz-KE-bpKQ', 'aqz-KE-bpKQ'],
    ['https://evil.example/watch?v=aqz-KE-bpKQ', null],
    ['https://youtube.com.evil.example/watch?v=aqz-KE-bpKQ', null],
    ['https://www.youtube.com/watch?v="><script>', null],
    ['not a url', null],
    [null, null],
  ])('youtubeId(%s) → %s', (url, expected) => {
    expect(youtubeId(url)).toBe(expected)
  })

  it.each([
    ['https://www.instagram.com/p/abc/', 'https://www.instagram.com/p/abc/'],
    ['javascript:alert(1)', null],
    ['https://instagram.com.evil.example/p/abc/', null],
  ])('instagramUrl(%s) → %s', (url, expected) => {
    expect(instagramUrl(url)).toBe(expected)
  })

  it.each([
    ['https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'youtube', false],
    ['https://www.youtube.com/shorts/aqz-KE-bpKQ', 'youtube', true],
    ['https://www.instagram.com/reel/C1a2B3c4D5e/', 'instagram', true],
    ['https://www.instagram.com/p/C1a2B3c4D5e', 'instagram', true],
    ['https://vimeo.com/76979871', 'vimeo', false],
    ['https://cdn.example.com/tour.mp4', 'file', false],
  ])('parseVideo(%s) → %s', (url, kind, vertical) => {
    expect(parseVideo(url)?.kind).toBe(kind)
    expect(parseVideo(url)?.vertical).toBe(vertical)
  })

  it.each([
    ['http://cdn.example.com/tour.mp4'],
    ['https://www.instagram.com/someuser/'],
    ['https://evil.example/reel/abc'],
    ['javascript:alert(1)'],
    ['https://instagram.com.evil.example/reel/C1a2B3c4D5e/'],
  ])('parseVideo rejects %s', (url) => {
    expect(parseVideo(url)).toBeNull()
  })

  it('builds privacy-friendly embed URLs', () => {
    const yt = parseVideo('https://youtu.be/aqz-KE-bpKQ')
    expect(yt?.kind === 'youtube' && yt.embedUrl).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/aqz-KE-bpKQ/)
    const ig = parseVideo('https://www.instagram.com/reels/C1a2B3c4D5e/')
    expect(ig?.kind === 'instagram' && ig.embedUrl).toBe('https://www.instagram.com/reel/C1a2B3c4D5e/embed/')
  })

  it('estimates reading time, with a minimum of one minute', () => {
    expect(readingMinutes(null)).toBe(1)
    const body = blocks(Array.from({ length: 600 }, () => 'word').join(' '))
    expect(readingMinutes(body as unknown as Parameters<typeof readingMinutes>[0])).toBe(3)
  })

  it('labels statuses and demo documents', () => {
    expect(projectStatusLabel('underConstruction')).toBe('Under construction')
    expect(projectStatusLabel('unknown')).toBeNull()
    expect(isDemoDocument('demo-project-x')).toBe(true)
    expect(isDemoDocument('drafts.demo-project-x')).toBe(true)
    expect(isDemoDocument('service-architecture')).toBe(false)
  })

  it('makes readable heading anchors', () => {
    expect(headingId('When should you start?')).toBe('when-should-you-start')
  })
})
