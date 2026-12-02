import { publicEnv } from './env/public'

/**
 * Site-wide URL helpers and placeholder detection.
 * Browser-safe: uses only public env values.
 */

/** Confirmed brand name (master brief). Everything else about the business comes from Sanity. */
export const BRAND_NAME = 'Ideation Architect'

export function resolveSiteUrl(siteUrl: string | undefined, vercelUrl: string | undefined): string {
  const base = siteUrl ?? (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')
  return base.replace(/\/+$/, '')
}

/** Canonical origin without a trailing slash, e.g. https://www.example.com */
export const SITE_URL = resolveSiteUrl(publicEnv.NEXT_PUBLIC_SITE_URL, publicEnv.NEXT_PUBLIC_VERCEL_URL)

/** Absolute, canonical URL for a site path. Query strings and fragments are dropped. */
export function absoluteUrl(path = '/', origin: string = SITE_URL): string {
  const cleanPath = path.split(/[?#]/)[0] ?? '/'
  const withSlash = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`
  const normalised = withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : withSlash
  return normalised === '/' ? `${origin}/` : `${origin}${normalised}`
}

const PLACEHOLDER_MARKER = /\[\s*placeholder\s*\]/i
const PLACEHOLDER_EMAIL_DOMAIN = /@example\.(com|org|net)$/i

/**
 * True when a business detail is still a placeholder (ARCHITECTURE §6.5).
 * Structured data and the launch check use this so fake details never reach
 * search engines.
 *
 * Detects: empty values, "[Placeholder]" markers, example.com/org/net emails,
 * and phone numbers whose digits after the +91 country code are all zeros.
 */
export function isPlaceholder(value: string | null | undefined): boolean {
  if (value == null) return true
  const trimmed = value.trim()
  if (trimmed === '') return true
  if (PLACEHOLDER_MARKER.test(trimmed)) return true
  if (PLACEHOLDER_EMAIL_DOMAIN.test(trimmed)) return true

  const looksLikePhone = /^[+\d\s()-]+$/.test(trimmed)
  if (looksLikePhone) {
    const digits = trimmed.replace(/\D/g, '')
    const national = digits.startsWith('91') && digits.length > 10 ? digits.slice(2) : digits
    if (national.length > 0 && /^0+$/.test(national)) return true
  }
  return false
}
