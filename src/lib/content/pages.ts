import 'server-only'

import { sanityFetch } from '@/lib/sanity/fetch'
import {
  ARTICLE_QUERY,
  ARTICLE_SLUGS_QUERY,
  ARTICLES_QUERY,
  HOME_QUERY,
  INDEX_PAGE_QUERY,
  PAGE_QUERY,
  PAGE_SLUGS_QUERY,
  PROJECT_QUERY,
  PROJECT_SLUGS_QUERY,
  PROJECTS_QUERY,
  SERVICE_QUERY,
  SERVICE_SLUGS_QUERY,
  SERVICES_QUERY,
} from '@/lib/sanity/queries'
import type { ContentType } from '@/lib/sanity/tags'

import type {
  ArticleCardResult,
  ArticleResult,
  HomeResult,
  IndexPageResult,
  PageResult,
  ProjectCardResult,
  ProjectResult,
  ServiceCardResult,
  ServiceResult,
} from './types'

/**
 * Content entry points for pages. Each call tags every document type its query
 * reads (D-010), so publishing any of them refreshes the page.
 */
const SECTION_TAGS: ContentType[] = ['service', 'project', 'article', 'projectCategory', 'blogCategory', 'location']
const PROJECT_TAGS: ContentType[] = ['project', 'projectCategory', 'location']
const ARTICLE_TAGS: ContentType[] = ['article', 'blogCategory']

/** Slugs come from the URL. Anything that cannot be a real slug is refused before it is cached or queried. */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const isSlug = (slug: string) => slug.length <= 120 && SLUG_PATTERN.test(slug)

async function getBySlug<T>(slug: string, query: string, tags: readonly ContentType[]): Promise<T | null> {
  if (!isSlug(slug)) return null
  return sanityFetch<T | null>({ query, params: { slug }, tags })
}

export const getHomePage = () => sanityFetch<HomeResult | null>({ query: HOME_QUERY, tags: ['home', ...SECTION_TAGS] })

export type IndexPageId = 'index-services' | 'index-projects' | 'index-blog' | 'index-contact'

export const getIndexPage = (id: IndexPageId) =>
  sanityFetch<IndexPageResult | null>({ query: INDEX_PAGE_QUERY, params: { id }, tags: ['indexPage', ...SECTION_TAGS] })

export const getPageSlugs = () => sanityFetch<string[]>({ query: PAGE_SLUGS_QUERY, tags: ['page'] })
export const getPage = (slug: string) => getBySlug<PageResult>(slug, PAGE_QUERY, ['page', ...SECTION_TAGS])

export const getServiceSlugs = () => sanityFetch<string[]>({ query: SERVICE_SLUGS_QUERY, tags: ['service'] })
export const getServices = () => sanityFetch<ServiceCardResult[]>({ query: SERVICES_QUERY, tags: ['service'] })
export const getService = (slug: string) => getBySlug<ServiceResult>(slug, SERVICE_QUERY, ['service', ...PROJECT_TAGS])

export const getProjectSlugs = () => sanityFetch<string[]>({ query: PROJECT_SLUGS_QUERY, tags: ['project'] })
export const getProjects = () => sanityFetch<ProjectCardResult[]>({ query: PROJECTS_QUERY, tags: PROJECT_TAGS })
export const getProject = (slug: string) => getBySlug<ProjectResult>(slug, PROJECT_QUERY, ['service', ...PROJECT_TAGS])

export const getArticleSlugs = () => sanityFetch<string[]>({ query: ARTICLE_SLUGS_QUERY, tags: ['article'] })
export const getArticles = () => sanityFetch<ArticleCardResult[]>({ query: ARTICLES_QUERY, tags: ARTICLE_TAGS })
export const getArticle = (slug: string) =>
  getBySlug<ArticleResult>(slug, ARTICLE_QUERY, ['author', 'service', ...PROJECT_TAGS, ...ARTICLE_TAGS])

/**
 * `generateStaticParams` result for a [slug] route. Cache Components rejects an
 * empty list, so a reserved value that always 404s stands in (ISSUES I-016).
 */
export function toStaticParams(slugs: string[]): Array<{ slug: string }> {
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: '__none__' }]
}
