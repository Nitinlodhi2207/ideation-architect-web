import type { Metadata } from 'next'

import { SiteShell } from '@/components/layout/SiteShell'
import { NotFoundContent } from '@/components/sections/NotFoundContent'

export const metadata: Metadata = { title: 'Page not found' }

/** 404 for addresses outside the public route group (e.g. /a/b/c), with the same header and footer. */
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  )
}
