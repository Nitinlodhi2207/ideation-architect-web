import type { ContactInfo, NavLinkItem, SiteImageData, SocialLink, SocialPlatform } from '@/types/site'

import type { ContactResult, ImageResult, LinkResult } from './types'

/**
 * Converts nullable query results into the strict props components expect.
 * Incomplete items (e.g. a link without a label) are dropped rather than
 * rendered half-empty.
 */

export function toImage(image: ImageResult | null | undefined): SiteImageData | null {
  if (!image?.url) return null
  return {
    url: image.url,
    alt: image.alt ?? '',
    width: image.width ?? undefined,
    height: image.height ?? undefined,
  }
}

export function toLink(link: LinkResult | null | undefined): NavLinkItem | null {
  if (!link?.label || !link.href) return null
  return { label: link.label, href: link.href }
}

export function toLinks(links: Array<LinkResult | null> | null | undefined): NavLinkItem[] {
  return (links ?? []).map(toLink).filter((link): link is NavLinkItem => link !== null)
}

const SOCIAL_PLATFORMS: ReadonlySet<string> = new Set(['instagram', 'facebook', 'linkedin', 'youtube', 'pinterest'])

export function toSocialLinks(
  links: Array<{ platform: string | null; url: string | null }> | null | undefined,
): SocialLink[] {
  return (links ?? []).flatMap((link) =>
    link.platform && link.url && SOCIAL_PLATFORMS.has(link.platform)
      ? [{ platform: link.platform as SocialPlatform, url: link.url }]
      : [],
  )
}

export function toContactInfo(contact: ContactResult | null | undefined): ContactInfo {
  const address = contact?.address
  const lineOne = [address?.street, address?.locality].filter(Boolean).join(', ')
  const lineTwo = [address?.city, [address?.state, address?.postalCode].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(', ')
  const addressLines = [lineOne, lineTwo].filter((line) => line.length > 0)

  return {
    phone: contact?.phone ?? undefined,
    whatsapp: contact?.whatsapp ?? undefined,
    email: contact?.email ?? undefined,
    addressLines: addressLines.length ? addressLines : undefined,
    hours: contact?.hours ?? undefined,
    mapUrl: contact?.mapUrl ?? undefined,
  }
}

/** "2026-11-10T09:00:00+05:30" → "10 Nov 2026" (Indian English, IST). */
export function formatDate(iso: string | null | undefined): string | null {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(date)
}
