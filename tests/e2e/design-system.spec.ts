import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

/**
 * Phase 2 design-system checks: layout at every breakpoint, accessibility,
 * keyboard behaviour of the mobile menu. Full-page screenshots are written to
 * test-results/design-system/ for visual review.
 */

/** Runs a test in one Playwright project only. */
function onlyProject(name: string, reason: string) {
  test.skip(test.info().project.name !== name, reason)
}

const WIDTHS = [360, 390, 430, 768, 1024, 1280, 1440, 1920] as const

/** Scrolls through the page so lazy images load, then waits for them. */
async function loadAllImages(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), undefined, {
    timeout: 20_000,
  })
}

test.describe('responsive layout', () => {
  test.beforeEach(() => onlyProject('desktop-chromium', 'runs once and sets its own viewports'))

  for (const width of WIDTHS) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/design-system')
      await loadAllImages(page)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(0)
      await page.screenshot({ path: `test-results/design-system/ds-${width}.png`, fullPage: true })
    })
  }
})

test('has no automatically detectable accessibility violations (WCAG 2.2 AA)', async ({ page }) => {
  await page.goto('/design-system')
  await loadAllImages(page)
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([])
})

test('skip link is the first focusable element and targets main content', async ({ page }) => {
  await page.goto('/design-system')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skip).toBeFocused()
  await expect(skip).toHaveAttribute('href', '#main')
})

test('hero image is the only high-priority image; the rest lazy-load', async ({ page }) => {
  await page.goto('/design-system')
  const eager = page.locator('img[fetchpriority="high"]')
  await expect(eager).toHaveCount(1)
  await expect(eager).toHaveAttribute('loading', 'eager')
  const lazyCount = await page.locator('img[loading="lazy"]').count()
  expect(lazyCount).toBeGreaterThanOrEqual(3)
})

test.describe('mobile menu', () => {
  test.beforeEach(() => onlyProject('mobile-chromium', 'phone layout only'))

  test('opens as a modal, traps focus, closes with Escape and restores focus', async ({ page }) => {
    await page.goto('/design-system')
    const trigger = page.getByRole('button', { name: 'Menu' })
    await expect(trigger).toBeVisible()

    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Site menu' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('link', { name: 'Services' }).first()).toBeVisible()
    // Quick-contact actions must be visible without scrolling the menu.
    await expect(dialog.getByRole('link', { name: 'WhatsApp' })).toBeInViewport()
    await expect(dialog.getByRole('link', { name: 'Call us' })).toBeInViewport()
    await page.screenshot({ path: 'test-results/design-system/menu-mobile.png' })

    // Focus stays inside the modal while tabbing.
    for (let i = 0; i < 4; i++) await page.keyboard.press('Tab')
    const focusInside = await page.evaluate(() => document.querySelector('dialog[open]')?.contains(document.activeElement))
    expect(focusInside).toBe(true)

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test('desktop navigation is hidden on phones', async ({ page }) => {
    await page.goto('/design-system')
    await expect(page.locator('header nav[aria-label="Main"]')).toBeHidden()
  })
})
