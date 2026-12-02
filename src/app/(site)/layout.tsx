import type { ReactNode } from 'react'

import { SiteShell } from '@/components/layout/SiteShell'

/**
 * Every public page must be fully static (all CMS data is cached and tagged).
 * This also makes an unknown slug wait for its complete render, so `notFound()`
 * returns a real 404 instead of a streamed "soft 404", and the build fails if a
 * page ever starts doing request-time work by accident (DECISIONS D-037).
 */
export const ensureStatic = 'navigation'

/** Public website shell. The Studio (/studio) sits outside this group. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>
}
