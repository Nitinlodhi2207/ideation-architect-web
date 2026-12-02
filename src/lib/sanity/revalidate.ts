import { parseBody } from 'next-sanity/webhook'
import type { NextRequest } from 'next/server'

import { isContentType, typeTag } from './tags'

interface WebhookPayload {
  _type?: unknown
}

export interface RevalidateWebhookOptions {
  /** SANITY_REVALIDATE_SECRET; without it every request is refused. */
  secret: string | undefined
  /** Wait for Sanity's eventual consistency before revalidating (true in production). */
  waitForConsistency: boolean
  /** Called once per tag to expire. */
  revalidate: (tag: string) => void
}

const json = (body: unknown, status = 200) => Response.json(body, { status })

/**
 * Handles Sanity's signed "content changed" webhook (ARCHITECTURE §5, DECISIONS D-002).
 * Nothing is revalidated unless the signature verifies against the shared secret.
 * Kept separate from the route so it can be unit tested.
 */
export async function handleRevalidateWebhook(
  request: NextRequest,
  { secret, waitForConsistency, revalidate }: RevalidateWebhookOptions,
): Promise<Response> {
  if (!secret) {
    return json({ revalidated: false, message: 'Revalidation is not configured.' }, 500)
  }

  let parsed: Awaited<ReturnType<typeof parseBody<WebhookPayload>>>
  try {
    parsed = await parseBody<WebhookPayload>(request, secret, waitForConsistency)
  } catch {
    return json({ revalidated: false, message: 'Invalid request body.' }, 400)
  }

  if (parsed.isValidSignature !== true) {
    return json({ revalidated: false, message: 'Invalid signature.' }, 401)
  }

  const documentType = parsed.body?._type
  if (typeof documentType !== 'string') {
    return json({ revalidated: false, message: 'Payload must include _type.' }, 400)
  }

  if (!isContentType(documentType)) {
    return json({ revalidated: false, message: `Ignored document type "${documentType}".` })
  }

  const tag = typeTag(documentType)
  revalidate(tag)
  return json({ revalidated: true, tags: [tag] })
}
