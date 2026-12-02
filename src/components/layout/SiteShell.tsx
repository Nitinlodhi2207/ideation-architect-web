import type { ReactNode } from 'react'

import { getSiteLayout } from '@/lib/content/site-settings'

import { Footer } from './Footer'
import { Header } from './Header'
import { MobileContactBar } from './MobileContactBar'
import { SkipLink } from './SkipLink'

/**
 * Header, main landmark, footer and mobile contact bar. Shared by the public
 * layout and the root 404 page. Everything comes from the CMS (D-003).
 */
export async function SiteShell({ children }: { children: ReactNode }) {
  const site = await getSiteLayout()

  return (
    <>
      <SkipLink />
      <Header items={site.nav} services={site.services} contact={site.contact} cta={site.cta} />
      <main id="main">{children}</main>
      <Footer
        blurb={site.description}
        services={site.services}
        studioLinks={site.studioLinks}
        legalLinks={site.legalLinks}
        contact={site.contact}
        socials={site.socials}
        cta={site.cta}
      />
      <MobileContactBar contact={site.contact} cta={site.cta} />
    </>
  )
}
