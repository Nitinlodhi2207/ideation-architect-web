import { describe, expect, it } from 'vitest'

import { toContactInfo } from '@/lib/content/mappers'
import type { HomeResult, ServiceResult, SiteLayoutResult } from '@/lib/content/types'
import { queryLocalDataset } from '@/lib/sanity/local-dataset'
import { HOME_QUERY, SERVICE_QUERY, SERVICE_SLUGS_QUERY, SITE_LAYOUT_QUERY } from '@/lib/sanity/queries'
import { demoDocuments } from '@studio/seed/demo-content'

/** The production GROQ queries, run against the demo documents (D-011, D-036). */

describe('site layout query', () => {
  it('returns settings and all services in display order', async () => {
    const result = await queryLocalDataset<SiteLayoutResult>(SITE_LAYOUT_QUERY)
    expect(result.settings?.brandName).toBe('Ideation Architect')
    expect(result.settings?.mainNav?.map((l) => l.href)).toEqual(['/services', '/projects', '/about', '/blog', '/contact'])
    expect(result.services.map((s) => s.slug)).toEqual([
      'architecture',
      'vastu-compliant-planning',
      'interior-design',
      'climate-responsive-design',
      'building-permission',
      'site-supervision-project-management',
    ])
  })

  it('maps the address into display lines without empty parts', async () => {
    const result = await queryLocalDataset<SiteLayoutResult>(SITE_LAYOUT_QUERY)
    expect(toContactInfo(result.settings?.contact).addressLines).toEqual([
      'Second Floor, Aakansha Building, 219, Near Vishal Mega Mart, ZONE 01, Maharana Pratap Nagar',
      'Bhopal, Madhya Pradesh 462011',
    ])
  })
})

describe('home query', () => {
  it('resolves every section with the data it renders', async () => {
    const home = await queryLocalDataset<HomeResult>(HOME_QUERY)
    const types = home.sections?.map((s) => s._type)
    expect(types).toEqual([
      'hero',
      'statement',
      'projectsShowcase',
      'servicesGrid',
      'pillars',
      'processSteps',
      'faqBlock',
      'articlesList',
      'ctaBanner',
    ])

    const byType = Object.fromEntries((home.sections ?? []).map((s) => [s._type, s]))
    const hero = byType.hero as unknown as { image: { url: string } }
    expect(hero.image.url).toMatch(/^https:\/\/images\.unsplash\.com\//)

    const services = byType.servicesGrid as unknown as { services: Array<{ slug: string }> }
    expect(services.services).toHaveLength(6)

    const projects = byType.projectsShowcase as unknown as { projects: Array<{ slug: string; location: string }> }
    expect(projects.projects).toHaveLength(3) // only featured
    expect(projects.projects.every((p) => p.location.endsWith('Bhopal'))).toBe(true)

    const articles = byType.articlesList as unknown as { articles: Array<{ publishedAt: string }> }
    const dates = articles.articles.map((a) => a.publishedAt)
    expect(dates).toEqual([...dates].sort().reverse()) // newest first
  })
})

describe('service query', () => {
  it('lists every service slug', async () => {
    const slugs = await queryLocalDataset<string[]>(SERVICE_SLUGS_QUERY)
    expect(slugs).toHaveLength(6)
  })

  it('returns a service with related projects (by reference) and the other services', async () => {
    const service = await queryLocalDataset<ServiceResult>(SERVICE_QUERY, { slug: 'climate-responsive-design' })
    expect(service.title).toBe('Climate-responsive design')
    expect(service.overview?.length).toBeGreaterThan(0)
    expect(service.relatedProjects.map((p) => p.slug)).toEqual(['house-with-a-timber-screen'])
    expect(service.otherServices).toHaveLength(5)
    expect(service.otherServices.some((s) => s.slug === 'climate-responsive-design')).toBe(false)
  })

  it('returns null for an unknown slug (page → 404)', async () => {
    await expect(queryLocalDataset(SERVICE_QUERY, { slug: 'does-not-exist' })).resolves.toBeNull()
  })

  it('never returns drafts', async () => {
    const withDraft = [
      ...demoDocuments,
      { _id: 'drafts.service-architecture', _type: 'service', title: 'DRAFT TITLE', slug: { current: 'architecture' } },
    ]
    const service = await queryLocalDataset<ServiceResult>(SERVICE_QUERY, { slug: 'architecture' }, withDraft)
    expect(service.title).toBe('Architecture')
  })
})

describe('demo content rules', () => {
  it('every service is linked from at least one demo project', async () => {
    for (const slug of await queryLocalDataset<string[]>(SERVICE_SLUGS_QUERY)) {
      const service = await queryLocalDataset<ServiceResult>(SERVICE_QUERY, { slug })
      expect(service.relatedProjects.length, slug).toBeGreaterThan(0)
    }
  })

  it('fictional content uses demo- ids; real entities do not', () => {
    for (const doc of demoDocuments) {
      if (doc._type === 'project' || doc._type === 'article') expect(doc._id).toMatch(/^demo-/)
      if (doc._type === 'service' || doc._type === 'siteSettings' || doc._type === 'home') expect(doc._id).not.toMatch(/^demo-/)
    }
  })
})
