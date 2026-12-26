import type { NextConfig } from 'next'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

import { assertProductionEnv } from './src/lib/env/production'
import { isIndexable } from './src/lib/indexing'

// Fails the production build early if essential configuration is missing.
assertProductionEnv()

// Cloudflare Workers (OpenNext): bindings available during `next dev`.
initOpenNextCloudflareForDev()

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // SAMEORIGIN (not DENY): Sanity's Presentation tool previews the site in an iframe on the same origin.
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Next.js 16 Cache Components (DECISIONS D-009). Partial Prefetching is set
  // explicitly, as the Next.js docs require when enabling Cache Components.
  cacheComponents: true,
  partialPrefetching: true,

  cacheLife: {
    // Default profile for all CMS content (ARCHITECTURE §5). Publishing in Sanity
    // revalidates immediately through the signed webhook; the hourly revalidate
    // is a safety net if a webhook is ever missed.
    content: {
      stale: 300, // client router may reuse a page for 5 minutes
      revalidate: 3600, // server refreshes in the background at most hourly
      expire: 60 * 60 * 24 * 30, // after 30 days without traffic, the next visit waits for fresh data
    },
  },

  images: {
    // Resizing and format conversion happen on the image CDN (Sanity, or the
    // demo-photo CDN in local demo mode), not on Vercel (DECISIONS D-016).
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
  },

  async headers() {
    const headers = [...securityHeaders]
    if (!isIndexable()) {
      headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' })
    }
    return [{ source: '/:path*', headers }]
  },
}

export default nextConfig
