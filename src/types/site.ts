/** Shared presentation types. Phase 3 maps Sanity query results onto these. */

export interface NavLinkItem {
  label: string
  href: string
}

export interface ContactInfo {
  phone?: string
  whatsapp?: string
  email?: string
  /** Address as display lines, e.g. ["12 Example Road", "Bhopal, Madhya Pradesh 462001"] */
  addressLines?: string[]
  hours?: string
  mapUrl?: string
}

export type SocialPlatform = 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'pinterest'

export interface SocialLink {
  platform: SocialPlatform
  url: string
}

/** A renderable image: a CDN URL plus alt text. Decorative images use alt="". */
export interface SiteImageData {
  url: string
  alt: string
  width?: number
  height?: number
}
