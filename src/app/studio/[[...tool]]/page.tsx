import { NextStudio } from 'next-sanity/studio'

import { isSanityConfigured } from '@/lib/sanity/config'

import config from '../../../../sanity.config'

// Studio's own metadata: noindex, same-origin referrer, mobile viewport.
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ maxWidth: 560, margin: '15vh auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ fontSize: 22, marginBottom: 12 }}>Sanity Studio is not connected yet</h1>
        <p style={{ lineHeight: 1.6 }}>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and <code>NEXT_PUBLIC_SANITY_DATASET</code>) once the
          client&apos;s Sanity project exists. Until then the website runs on the bundled demo content. See
          docs/SANITY_SETUP.md.
        </p>
      </main>
    )
  }
  return <NextStudio config={config} />
}
