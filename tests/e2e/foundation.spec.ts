import { expect, test } from '@playwright/test'
import { encodeSignatureHeader, SIGNATURE_HEADER_NAME } from '@sanity/webhook'

import { E2E_WEBHOOK_SECRET } from '../../playwright.config'

import { collectPageErrors } from './helpers'

/**
 * Phase 1 foundation smoke tests: routing, the indexing gate, security
 * headers, the signed webhook and the Studio route.
 */

test('homepage renders content from the data layer', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-IN')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Create a home that defines who you are')
})

/** Our own code must never log errors or fail hydration (clean browser, no extensions). */
for (const path of ['/', '/services/architecture', '/design-system']) {
  test(`${path} hydrates with no console errors`, async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto(path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1000) // allow hydration and late client effects to finish
    expect(errors).toEqual([])
  })
}

test('indexing gate is closed outside production (meta, header and robots.txt)', async ({ page, request }) => {
  const response = await page.goto('/')
  expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')

  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)
  const body = await robots.text()
  expect(body).toContain('User-Agent: *')
  expect(body).toContain('Disallow: /')
})

test('security headers are set and the framework is not advertised', async ({ request }) => {
  const response = await request.get('/')
  const headers = response.headers()
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
  expect(headers['x-frame-options']).toBe('SAMEORIGIN')
  expect(headers['x-powered-by']).toBeUndefined()
})

test('unknown routes return a real 404', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found')
})

test('revalidation webhook rejects unsigned requests', async ({ request }) => {
  const response = await request.post('/api/revalidate', { data: { _type: 'service' } })
  expect(response.status()).toBe(401)
})

test('revalidation webhook accepts a correctly signed request on the running server', async ({ request }) => {
  const body = JSON.stringify({ _type: 'siteSettings' })
  const signature = await encodeSignatureHeader(body, Date.now(), E2E_WEBHOOK_SECRET)
  const response = await request.post('/api/revalidate', {
    headers: { 'content-type': 'application/json', [SIGNATURE_HEADER_NAME]: signature },
    data: body,
  })
  expect(response.status()).toBe(200)
  expect(await response.json()).toEqual({ revalidated: true, tags: ['type:siteSettings'] })

  // The page still renders after its cache tag has been expired.
  const page = await request.get('/')
  expect(page.status()).toBe(200)
})

test('draft mode cannot be enabled without Sanity configuration', async ({ request }) => {
  const response = await request.get('/api/draft-mode/enable')
  expect(response.status()).toBe(501)
})

test('studio route explains setup while no Sanity project is connected', async ({ page }) => {
  const response = await page.goto('/studio')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { name: 'Sanity Studio is not connected yet' })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})
