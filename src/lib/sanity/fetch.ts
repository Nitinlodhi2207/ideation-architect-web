import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'
import { draftMode } from 'next/headers'

import { serverEnv } from '@/lib/env/server'
import { isProductionDeployment } from '@/lib/indexing'

import { sanityClient } from './client'
import { queryLocalDataset } from './local-dataset'
import { type ContentType, typeTag } from './tags'

export interface SanityFetchOptions {
  query: string
  params?: Record<string, string | number | boolean | null>
  /** Every document type the query reads (DECISIONS D-010). */
  tags: readonly ContentType[]
}

/**
 * The only way page code reads CMS content (ARCHITECTURE §7.2).
 *
 * - Cached with Cache Components, tagged per document type, `content` lifetime.
 * - Draft mode: Next.js re-runs cached functions on every request, and this
 *   switches to the `drafts` perspective with the server-only read token.
 * - No Sanity project configured: same query against the local demo dataset,
 *   except on the production deployment, where that is an error.
 */
export async function sanityFetch<T>({ query, params = {}, tags }: SanityFetchOptions): Promise<T> {
  'use cache'
  cacheLife('content')
  cacheTag(...tags.map(typeTag))

  const { isEnabled: isDraft } = await draftMode()

  if (sanityClient) {
    if (isDraft) {
      const token = serverEnv.SANITY_API_READ_TOKEN
      if (!token) throw new Error('Draft mode needs SANITY_API_READ_TOKEN.')
      return sanityClient
        .withConfig({ token, perspective: 'drafts', useCdn: false, stega: false })
        .fetch<T>(query, params)
    }
    return sanityClient.fetch<T>(query, params)
  }

  if (isProductionDeployment(serverEnv.VERCEL_ENV)) {
    throw new Error('Sanity is not configured. Production never falls back to demo content.')
  }
  return queryLocalDataset<T>(query, params)
}
