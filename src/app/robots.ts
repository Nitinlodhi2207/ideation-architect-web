import type { MetadataRoute } from 'next'

import { isIndexable } from '@/lib/indexing'
import { absoluteUrl } from '@/lib/site'

/**
 * robots.txt (ARCHITECTURE §9.3). While the indexing gate is closed (previews,
 * demo-content period) all crawling is disallowed. Pages also carry noindex.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/studio', '/api/'] },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
