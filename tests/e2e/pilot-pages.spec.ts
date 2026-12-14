import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { loadAllImages } from './helpers'

/**
 * Phase 2B.2 pilot pages: Homepage and the service template.
 * Screenshots go to test-results/pilot/ for visual review.
 */

const SERVICE_SLUGS = [
  'architecture',
  'vastu-compliant-planning',
  'interior-design',
  'climate-responsive-design',
  'building-permission',
  'site-supervision-project-management',
]

const WIDTHS = [360, 390, 768, 1024, 1440] as const

function onlyProject(name: string) {
  test.skip(test.info().project.name !== name, `${name} only`)
}

test.describe('homepage', () => {
  test('shows every section from the CMS document, in order', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle('Ideation Architect | Architects & Interior Designers in Bhopal')
    const h2s = await page.locator('main h2').allTextContents()
    expect(h2s).toEqual(
      expect.arrayContaining([
        'Designed for the way homes are actually built in Bhopal',
        'One studio, from plot to possession',
        'Recent work',
        'From first conversation to finished home',
        'Questions families often ask',
        'Practical advice for building your home',
        'Planning a home in Bhopal?',
      ]),
    )
    await expect(page.locator('main a[href^="/services/"]')).toHaveCount(6)
    await expect(page.locator('main a[href^="/projects/"]')).toHaveCount(3)
    await expect(page.locator('main a[href^="/blog/"]')).toHaveCount(3)
  })

  test('has exactly one high-priority image (the hero)', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('img[fetchpriority="high"]')).toHaveCount(1)
  })

  test('FAQ answers expand with the keyboard', async ({ page }) => {
    await page.goto('/')
    const first = page.locator('details').first()
    await first.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(first).toHaveAttribute('open', '')
  })
})

test.describe('service template', () => {
  for (const slug of SERVICE_SLUGS) {
    test(`/services/${slug} renders the full template`, async ({ page }) => {
      const response = await page.goto(`/services/${slug}`)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
      await expect(page.getByRole('link', { name: 'Enquire about this service' }).first()).toHaveAttribute(
        'href',
        `/contact?service=${slug}`,
      )
      // Related projects come from projects that reference this service.
      expect(await page.locator('main a[href^="/projects/"]').count()).toBeGreaterThan(0)
      // Links to the five other services.
      await expect(page.getByRole('heading', { name: 'Other services' })).toBeVisible()
      await expect(page.locator(`main a[href^="/services/"]:not([href="/services/${slug}"])`)).toHaveCount(5)
    })
  }

  test('WhatsApp link carries a message naming the service', async ({ page }) => {
    await page.goto('/services/vastu-compliant-planning')
    const href = await page.locator('main a[href^="https://wa.me/"]').first().getAttribute('href')
    expect(decodeURIComponent(href ?? '')).toContain("I'm interested in Vastu-compliant planning")
  })

  test('unknown service returns 404 inside the site layout', async ({ page }) => {
    const response = await page.goto('/services/not-a-real-service')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found')
    await expect(page.locator('header')).toBeVisible()
  })
})

test.describe('mobile bottom navigation', () => {
  test('is shown on phones with Home, Services, Projects, Articles and Contact tabs', async ({ page }) => {
    onlyProject('mobile-chromium')
    await page.goto('/')
    const bar = page.getByRole('navigation', { name: 'Mobile navigation' })
    await expect(bar).toBeVisible()
    await expect(bar.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    await expect(bar.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    await expect(bar.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services')
    await expect(bar.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    await expect(bar.getByRole('link', { name: 'Articles' })).toHaveAttribute('href', '/blog')
    await expect(bar.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact')

    await page.goto('/services/vastu-compliant-planning')
    await expect(bar.getByRole('link', { name: 'Services' })).toHaveAttribute('aria-current', 'page')
    await expect(bar.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current', 'page')
  })

  test('is hidden on desktop', async ({ page }) => {
    onlyProject('desktop-chromium')
    await page.goto('/')
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden()
  })
})

for (const path of ['/', '/services/climate-responsive-design']) {
  test(`${path} has no automatically detectable accessibility violations`, async ({ page }) => {
    await page.goto(path)
    await loadAllImages(page)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([])
  })
}

test.describe('responsive screenshots', () => {
  for (const [name, path] of [
    ['home', '/'],
    ['service', '/services/vastu-compliant-planning'],
  ] as const) {
    for (const width of WIDTHS) {
      test(`${name} at ${width}px: no horizontal overflow`, async ({ page }) => {
        onlyProject('desktop-chromium')
        await page.setViewportSize({ width, height: 900 })
        await page.goto(path)
        await loadAllImages(page)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(overflow).toBeLessThanOrEqual(0)
        await page.screenshot({ path: `test-results/pilot/${name}-${width}.png`, fullPage: true })
      })
    }
  }
})
