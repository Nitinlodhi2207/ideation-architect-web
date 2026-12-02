'use client'

/**
 * Global next/image loader (DECISIONS D-016). Images are resized and converted
 * (AVIF/WebP via auto=format) by the source CDN, never by Vercel:
 *   - cdn.sanity.io        → Sanity Image API
 *   - images.unsplash.com  → Unsplash CDN (demo photos in local demo mode only)
 * Both accept the same w / q / auto / fit parameters.
 */

const RESIZING_CDNS = new Set(['cdn.sanity.io', 'images.unsplash.com'])

export interface ImageLoaderParams {
  src: string
  width: number
  quality?: number
}

export default function imageLoader({ src, width, quality }: ImageLoaderParams): string {
  // Local files in /public (e.g. icons) are served as-is.
  if (src.startsWith('/')) return `${src}?w=${width}`

  const url = new URL(src)
  if (!RESIZING_CDNS.has(url.hostname)) return src

  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  if (!url.searchParams.has('fit')) url.searchParams.set('fit', 'max')
  return url.toString()
}
