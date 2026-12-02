import { expect, test } from '@playwright/test'

import { loadAllImages } from './helpers'

/**
 * Homepage refinements requested 2026-11-26 (seven points), checked on phones
 * first and then on tablet and desktop sizes.
 */

const desktopOnly = () => test.skip(test.info().project.name !== 'desktop-chromium', 'sets its own viewports')

const VIEWPORTS = [
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
]

const ratio = (box: { width: number; height: number } | null) => (box ? box.width / box.height : 0)

for (const viewport of VIEWPORTS) {
  test(`${viewport.width}×${viewport.height}: 16:9 hero, no overflow, footer within 40% of the screen`, async ({ page }) => {
    desktopOnly()
    await page.setViewportSize(viewport)
    await page.goto('/')

    // 1. Hero photograph in 16:9; on desktop the whole hero is 16:9 with nothing spilling out.
    const hero = page.locator('[data-hero]')
    const photo = viewport.width >= 1024 ? hero : hero.locator('> div').first()
    expect(ratio(await photo.boundingBox())).toBeCloseTo(16 / 9, 1)
    expect(await hero.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1)

    // 7. Compact footer.
    const footer = await page.locator('footer').boundingBox()
    expect(footer!.height, `footer ${Math.round(footer!.height)}px`).toBeLessThanOrEqual(viewport.height * 0.4)

    // Nothing wider than the screen.
    await loadAllImages(page)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)

    await page.screenshot({ path: `test-results/home-v3/home-${viewport.width}.png`, fullPage: true })
  })
}

test('footer stays within 40% of the screen on other pages too', async ({ page }) => {
  for (const path of ['/contact', '/blog/vastu-basics-for-a-new-home-plan', '/services/architecture']) {
    await page.goto(path)
    const box = await page.locator('footer').boundingBox()
    expect(box!.height, path).toBeLessThanOrEqual(page.viewportSize()!.height * 0.4)
  }
})

test('2. about-the-studio statement sits in a framed panel with a call to action', async ({ page }) => {
  await page.goto('/')
  const panel = page.locator('main section').nth(1)
  await expect(panel.locator('svg[preserveAspectRatio="none"] path')).toHaveCount(9) // decorative waves
  await expect(panel.getByRole('link', { name: 'About the studio' })).toHaveAttribute('href', '/about')
})

test('3. recent work shows project reels that play in a dialog', async ({ page }) => {
  await page.goto('/')
  const reels = page.getByRole('heading', { name: 'Reels and videos' })
  await expect(reels).toBeVisible()
  const play = page.getByRole('button', { name: /Play video/ }).first()
  await expect(page.locator('iframe')).toHaveCount(0) // nothing loads from YouTube before play
  await play.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('iframe')).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\//)
  await page.keyboard.press('Escape')
  await expect(page.locator('iframe')).toHaveCount(0) // closing removes the player
  await expect(play).toBeFocused()
})

test('3. project pages list their reels and videos', async ({ page }) => {
  await page.goto('/projects/house-with-a-timber-court')
  await expect(page.getByRole('heading', { name: 'Reels and videos' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Play video/ })).toHaveCount(1)
})

test('4. services are framed tiles with images, linking to every service', async ({ page }) => {
  await page.goto('/')
  const tiles = page.locator('main article').filter({ has: page.locator('a[href^="/services/"]') })
  await expect(tiles).toHaveCount(6)
  for (const tile of await tiles.all()) await expect(tile.locator('img')).toHaveCount(1)
})

test('5. why-choose-us is a blueprint sheet with four numbered reasons', async ({ page }) => {
  await page.goto('/')
  const sheet = page.getByRole('heading', { name: 'Designed for the way homes are actually built in Bhopal' }).locator('xpath=ancestor::section')
  await expect(sheet.locator('ol > li')).toHaveCount(4)
  await expect(sheet.locator('ol > li svg')).toHaveCount(4)
})

test('6. "Articles" replaces "Journal" and article images are 4:5', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Journal', { exact: true })).toHaveCount(0)
  await expect(page.locator('header a[href="/blog"]').first()).toHaveText('Articles')
  for (const path of ['/', '/blog', '/blog/vastu-basics-for-a-new-home-plan']) {
    await page.goto(path)
    const images = page.locator('[data-article-image]')
    expect(await images.count(), path).toBeGreaterThan(0)
    for (const image of await images.all()) expect(ratio(await image.boundingBox())).toBeCloseTo(4 / 5, 2)
  }
})
