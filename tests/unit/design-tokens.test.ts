import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

/**
 * Guards the colour tokens in src/styles/globals.css against accessibility
 * regressions. Reads the real CSS, so changing a token re-runs these checks.
 */
const css = readFileSync(fileURLToPath(new URL('../../src/styles/globals.css', import.meta.url)), 'utf8')

const tokens: Record<string, string> = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1]!, m[2]!.toLowerCase()]),
)

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(foreground: string, background: string): number {
  const a = luminance(tokens[foreground] ?? '')
  const b = luminance(tokens[background] ?? '')
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

// [foreground, background, minimum ratio, why]
const REQUIREMENTS: Array<[string, string, number, string]> = [
  ['ink', 'canvas', 7, 'body text (AAA)'],
  ['ink', 'sand', 7, 'body text on alternate sections (AAA)'],
  ['ink', 'paper', 7, 'text in form fields (AAA)'],
  ['muted', 'canvas', 4.5, 'secondary text'],
  ['muted', 'sand', 4.5, 'secondary text on sand'],
  ['muted', 'paper', 4.5, 'hints'],
  ['placeholder', 'paper', 4.5, 'placeholder text'],
  ['canvas', 'ink', 4.5, 'primary button label'],
  ['white', 'accent', 4.5, 'accent button label'],
  ['white', 'accent-hover', 4.5, 'accent button hover label'],
  ['accent', 'canvas', 4.5, 'accent text, numbers'],
  ['accent', 'sand', 4.5, 'accent text on sand'],
  ['accent-hover', 'accent-soft', 4.5, 'accent badge'],
  ['on-umber', 'umber', 7, 'footer text (AAA)'],
  ['on-umber-muted', 'umber', 4.5, 'footer secondary text'],
  ['umber', 'on-umber', 4.5, 'light button label on footer'],
  ['error', 'canvas', 4.5, 'error messages'],
  ['error', 'paper', 4.5, 'error messages near fields'],
  ['success', 'canvas', 4.5, 'success messages'],
  ['accent-on-dark', 'umber', 4.5, 'terracotta labels and numbers on the dark band'],
  ['white', 'accent', 4.5, 'headings on the terracotta band'],
  ['on-umber', 'accent', 4.5, 'body text and button labels on the terracotta band'],
  ['umber', 'on-umber', 4.5, 'light button on the terracotta band'],
  ['white', 'accent', 3, 'focus ring on the terracotta band'],
  ['subtle', 'paper', 3, 'input borders (non-text contrast, WCAG 1.4.11)'],
  ['subtle', 'canvas', 3, 'icons and input borders on canvas'],
  ['accent', 'canvas', 3, 'focus ring on light surfaces (WCAG 2.4.11)'],
  ['on-umber', 'umber', 3, 'focus ring on the umber surface'],
]

describe('design tokens', () => {
  it('defines every colour the requirements reference', () => {
    const referenced = new Set(REQUIREMENTS.flatMap(([fg, bg]) => [fg, bg]))
    for (const name of referenced) expect(tokens[name], `--color-${name}`).toMatch(/^#[0-9a-f]{6}$/)
  })

  it.each(REQUIREMENTS)('%s on %s ≥ %s:1 (%s)', (foreground, background, minimum) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(minimum)
  })
})
