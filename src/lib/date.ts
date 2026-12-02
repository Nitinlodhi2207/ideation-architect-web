import { cacheLife } from 'next/cache'

/**
 * Current year for the footer copyright. Under Cache Components, reading the
 * clock during prerender must happen inside a cached function; it refreshes daily.
 */
export async function getCurrentYear(): Promise<number> {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}
