import { encodeSignatureHeader, SIGNATURE_HEADER_NAME } from '@sanity/webhook'
import { NextRequest } from 'next/server'
import { describe, expect, it, vi } from 'vitest'

import { handleRevalidateWebhook } from '@/lib/sanity/revalidate'

const SECRET = 'test-webhook-secret-123456'

async function signedRequest(body: string, secret = SECRET) {
  const signature = await encodeSignatureHeader(body, Date.now(), secret)
  return new NextRequest('http://localhost/api/revalidate', {
    method: 'POST',
    headers: { 'content-type': 'application/json', [SIGNATURE_HEADER_NAME]: signature },
    body,
  })
}

function unsignedRequest(body: string) {
  return new NextRequest('http://localhost/api/revalidate', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
  })
}

// Note: no default parameter here, so `undefined` really means "no secret configured".
const runWith = (request: NextRequest, secret: string | undefined) => {
  const revalidate = vi.fn<(tag: string) => void>()
  const response = handleRevalidateWebhook(request, { secret, waitForConsistency: false, revalidate })
  return { response, revalidate }
}
const run = (request: NextRequest) => runWith(request, SECRET)

describe('Sanity revalidation webhook', () => {
  it('refuses everything when no secret is configured', async () => {
    const { response, revalidate } = runWith(await signedRequest('{"_type":"service"}'), undefined)
    expect((await response).status).toBe(500)
    expect(revalidate).not.toHaveBeenCalled()
  })

  it('rejects unsigned requests', async () => {
    const { response, revalidate } = run(unsignedRequest('{"_type":"service"}'))
    expect((await response).status).toBe(401)
    expect(revalidate).not.toHaveBeenCalled()
  })

  it('rejects requests signed with the wrong secret', async () => {
    const { response, revalidate } = run(await signedRequest('{"_type":"service"}', 'some-other-secret-value'))
    expect((await response).status).toBe(401)
    expect(revalidate).not.toHaveBeenCalled()
  })

  it('revalidates the document type tag for a valid signed request', async () => {
    const { response, revalidate } = run(await signedRequest('{"_type":"project","_id":"demo-project-1"}'))
    const res = await response
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ revalidated: true, tags: ['type:project'] })
    expect(revalidate).toHaveBeenCalledExactlyOnceWith('type:project')
  })

  it('ignores document types the website does not render', async () => {
    const { response, revalidate } = run(await signedRequest('{"_type":"sanity.imageAsset"}'))
    const res = await response
    expect(res.status).toBe(200)
    expect((await res.json()).revalidated).toBe(false)
    expect(revalidate).not.toHaveBeenCalled()
  })

  it('returns 400 when the payload has no _type', async () => {
    const { response, revalidate } = run(await signedRequest('{"_id":"x"}'))
    expect((await response).status).toBe(400)
    expect(revalidate).not.toHaveBeenCalled()
  })
})
