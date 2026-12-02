import type { Metadata } from 'next'

import type { SeoResult } from './types'

/**
 * Title and description from a document's SEO fields, with fallbacks.
 * Canonical, Open Graph and robots are added by the central builder in Phase 7.
 */
export function basicMetadata(seo: SeoResult | null | undefined, title?: string | null, description?: string | null): Metadata {
  return {
    title: seo?.title ?? title ?? undefined,
    description: seo?.description ?? description ?? undefined,
  }
}
