import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { isIndexable } from '@/lib/indexing'
import { BRAND_NAME, SITE_URL } from '@/lib/site'

import { fontArchivo } from './fonts'

import '@/styles/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND_NAME, template: `%s | ${BRAND_NAME}` },
  // Indexing gate (ARCHITECTURE §9.2): noindex unless explicitly enabled on production.
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#f5f1ea',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={fontArchivo.variable}>
      <body>{children}</body>
    </html>
  )
}
