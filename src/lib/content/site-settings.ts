import 'server-only'

import { sanityFetch } from '@/lib/sanity/fetch'
import { SITE_IDENTITY_QUERY, SITE_LAYOUT_QUERY } from '@/lib/sanity/queries'
import { BRAND_NAME } from '@/lib/site'
import type { ContactInfo, NavLinkItem, SocialLink } from '@/types/site'

import { toContactInfo, toLink, toLinks, toSocialLinks } from './mappers'
import type { SiteLayoutResult } from './types'

export interface SiteIdentity {
  brandName: string | null
  tagline: string | null
}

export function getSiteIdentity(): Promise<SiteIdentity | null> {
  return sanityFetch<SiteIdentity | null>({ query: SITE_IDENTITY_QUERY, tags: ['siteSettings'] })
}

export interface SiteLayout {
  brandName: string
  description: string
  contact: ContactInfo
  socials: SocialLink[]
  nav: NavLinkItem[]
  cta: NavLinkItem
  studioLinks: NavLinkItem[]
  legalLinks: NavLinkItem[]
  /** All published services, in display order (header menu, footer, forms). */
  services: NavLinkItem[]
}

const FALLBACK_CTA: NavLinkItem = { label: 'Start your project', href: '/contact' }

/** Site chrome data (header, footer, mobile contact bar). Services come from the CMS collection (D-003). */
export async function getSiteLayout(): Promise<SiteLayout> {
  const result = await sanityFetch<SiteLayoutResult>({
    query: SITE_LAYOUT_QUERY,
    tags: ['siteSettings', 'service'],
  })
  const settings = result.settings

  return {
    brandName: settings?.brandName ?? BRAND_NAME,
    description: settings?.description ?? '',
    contact: toContactInfo(settings?.contact),
    socials: toSocialLinks(settings?.socialLinks),
    nav: toLinks(settings?.mainNav),
    cta: toLink(settings?.headerCta) ?? FALLBACK_CTA,
    studioLinks: toLinks(settings?.studioLinks),
    legalLinks: toLinks(settings?.legalLinks),
    services: result.services.flatMap((service) =>
      service.title && service.slug ? [{ label: service.title, href: `/services/${service.slug}` }] : [],
    ),
  }
}
