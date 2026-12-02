import { defineEnableDraftMode } from 'next-sanity/draft-mode'

import { serverEnv } from '@/lib/env/server'
import { sanityClient } from '@/lib/sanity/client'

/**
 * Enables draft mode for Sanity's Presentation tool. `defineEnableDraftMode`
 * validates the preview secret with Sanity before enabling anything.
 */
export async function GET(request: Request): Promise<Response> {
  const token = serverEnv.SANITY_API_READ_TOKEN
  if (!sanityClient || !token) {
    return new Response('Draft mode is not configured.', { status: 501 })
  }
  const { GET: enable } = defineEnableDraftMode({ client: sanityClient.withConfig({ token }) })
  return enable(request)
}
