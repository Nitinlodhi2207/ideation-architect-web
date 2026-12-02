import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'

import { serverEnv } from '@/lib/env/server'
import { handleRevalidateWebhook } from '@/lib/sanity/revalidate'

/**
 * Sanity webhook endpoint (signed). Configure in Sanity → API → Webhooks:
 *   URL: https://<site>/api/revalidate · Method: POST · Secret: SANITY_REVALIDATE_SECRET
 *   Projection: {_type} · Trigger on create, update, delete (published documents only)
 *
 * `expire: 0` makes the next visitor get fresh content (no stale window).
 */
export async function POST(request: NextRequest): Promise<Response> {
  return handleRevalidateWebhook(request, {
    secret: serverEnv.SANITY_REVALIDATE_SECRET,
    waitForConsistency: true,
    revalidate: (tag) => revalidateTag(tag, { expire: 0 }),
  })
}
