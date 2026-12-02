import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { collectPageErrors, loadAllImages } from './helpers'

/**
 * Phase 2B.3: every remaining template, plus a crawl of all internal links.
 * Screenshots go to test-results/site/ for visual review.
 */

const TEMPLATES = [
  ['services', '/services'],
  ['projects', '/projects'],
  ['project', '/projects/house-with-a-timber-court'],
  ['about', '/about'],
  ['journal', '/blog'],
  ['article', '/blog/building-permission-in-bhopal-what-to-prepare'],
  ['contact', '/contact'],
  ['privacy', '/privacy-policy'],
  ['404', '/no-such-page'],
] as const

const desktopOnly = () => test.skip(test.info().project.name !== 'desktop-chromium', 'sets its own viewports')

test('every internal link on the site resolves', async ({ request }) => {
  desktopOnly()
  test.setTimeout(120_000)
  const queue = ['/']
  const seen = new Set(queue)
  const broken: string[] = []
  const titles = new Map<string, string>()

  while (queue.length) {
    const path = queue.shift()!
    const response = await request.get(path)
    if (response.status() !== 200) {
      broken.push(`${path} → ${response.status()}`)
      continue
    }
    const html = await response.text()
    const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? ''
    if (titles.has(title)) broken.push(`duplicate title "${title}": ${titles.get(title)} and ${path}`)
    titles.set(title, path)
    for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#]*)"/g)) {
      const target = href!.split('?')[0]!
      if (!seen.has(target)) {
        seen.add(target)
        queue.push(target)
      }
    }
  }
  expect(broken).toEqual([])
  // 6 services, 4 projects, 3 articles, 7 other pages: none may be orphaned.
  expect([...seen].sort()).toHaveLength(6 + 4 + 3 + 7)
})

for (const [name, path] of TEMPLATES) {
  test(`${name}: one h1, no errors, no accessibility violations`, async ({ page }) => {
    const errors = collectPageErrors(page)
    const response = await page.goto(path)
    expect(response?.status()).toBe(name === '404' ? 404 : 200)
    await expect(page.locator('h1')).toHaveCount(1)
    expect(await page.locator('img[fetchpriority="high"]').count()).toBeLessThanOrEqual(1)
    await loadAllImages(page)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([])
    expect(errors.filter((error) => !(name === '404' && error.includes('404')))).toEqual([])
  })

  for (const width of [360, 768, 1440]) {
    test(`${name} at ${width}px: no horizontal overflow`, async ({ page }) => {
      desktopOnly()
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      await loadAllImages(page)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
      await page.screenshot({ path: `test-results/site/${name}-${width}.png`, fullPage: true })
    })
  }
}

test('unknown addresses return a real 404 with header and footer', async ({ page }) => {
  for (const path of ['/no-such-page', '/a/b/c', '/projects/nope', '/blog/nope', '/projects/__none__', '/Not%20A%20Slug']) {
    const response = await page.goto(path)
    expect(response?.status(), path).toBe(404)
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
  }
})

test.describe('project filter', () => {
  test('shows only the chosen type and announces the count', async ({ page }) => {
    await page.goto('/projects')
    const cards = page.locator('main article:visible')
    await expect(cards).toHaveCount(4)
    await page.getByRole('button', { name: 'Interior' }).click()
    await expect(cards).toHaveCount(1)
    await expect(page.getByRole('button', { name: 'Interior' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByText('1 project shown')).toBeAttached()
    await page.getByRole('button', { name: 'All', exact: true }).click()
    await expect(cards).toHaveCount(4)
  })

  test('lists everything without JavaScript', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
    const page = await context.newPage()
    await page.goto('/projects')
    await expect(page.locator('main article:visible')).toHaveCount(4)
    await expect(page.getByRole('button', { name: 'Interior' })).toBeHidden()
    await context.close()
  })
})

test('project gallery: opens, moves with arrow keys, closes and restores focus', async ({ page }) => {
  await page.goto('/projects/house-with-a-timber-court')
  const thumbnails = page.locator('[data-gallery] figure button')
  await expect(thumbnails).toHaveCount(3)
  await thumbnails.nth(0).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('1 / 3')
  await page.waitForTimeout(800)
  await page.screenshot({ path: `test-results/site/lightbox-${test.info().project.name}.png` })
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('2 / 3')
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('ArrowLeft')
  await expect(dialog).toContainText('3 / 3')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(thumbnails.nth(0)).toBeFocused()
})

test('demo projects and articles are labelled as samples', async ({ page }) => {
  await page.goto('/projects/house-with-a-timber-court')
  await expect(page.getByText('Sample project')).toBeVisible()
  await page.goto('/blog/vastu-basics-for-a-new-home-plan')
  await expect(page.getByText('Sample article')).toBeVisible()
})

test.describe('contact form (layout only until Phase 6)', () => {
  test('pre-selects the service named in the link', async ({ page }) => {
    await page.goto('/services/interior-design')
    await page.getByRole('link', { name: 'Enquire about this service' }).first().click()
    await expect(page).toHaveURL(/\/contact\?service=interior-design/)
    await expect(page.getByLabel('Service required')).toHaveValue('interior-design')
  })

  test('ignores an unknown service in the link', async ({ page }) => {
    await page.goto('/contact?service=%3Cscript%3E')
    await expect(page.getByLabel('Service required')).toHaveValue('')
  })

  test('says plainly that nothing was sent, keeps the answers and never puts them in the address', async ({ page }) => {
    const posts: string[] = []
    page.on('request', (request) => {
      if (request.method() === 'POST') posts.push(request.url())
    })
    await page.goto('/contact')
    await page.getByRole('button', { name: 'Send enquiry' }).click()
    await expect(page.getByText('nothing was sent')).toHaveCount(0) // required fields stop it first

    await page.getByLabel('Your name').fill('Test Person')
    await page.getByLabel('Phone number').fill('9999999999')
    await page.getByRole('button', { name: 'Send enquiry' }).click()
    await expect(page.getByText('nothing was sent')).toBeVisible()
    await expect(page.getByLabel('Your name')).toHaveValue('Test Person')
    expect(page.url()).not.toContain('Test')
    expect(posts).toEqual([])
  })

  test('keeps answers entered before JavaScript has loaded', async ({ page }) => {
    // Hold back every script until the visitor has already started on the form.
    let release = () => {}
    const held = new Promise<void>((resolve) => (release = resolve))
    await page.route('**/_next/static/**/*.js', async (route) => {
      await held
      await route.continue()
    })
    await page.goto('/contact?service=interior-design', { waitUntil: 'commit' })
    await page.getByLabel('Your name').fill('Early Typist')
    await page.getByText('A general question').click()
    release()
    await expect(page.getByLabel('Message', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Your name')).toHaveValue('Early Typist')
  })

  test('switches to the general question fields by keyboard', async ({ page }) => {
    await page.goto('/contact')
    await page.getByRole('radio', { name: 'A new project' }).focus()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByLabel('Message', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Service required')).toHaveCount(0)
  })
})
