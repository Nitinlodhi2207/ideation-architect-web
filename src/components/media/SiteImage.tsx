import Image from 'next/image'

import { cn } from '@/lib/cn'
import type { SiteImageData } from '@/types/site'

interface SiteImageProps {
  image: SiteImageData
  /** Required: how wide the image renders at each breakpoint, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes: string
  /**
   * Marks the template's LCP image: loads eagerly with high fetch priority.
   * Use on exactly one above-the-fold image per page (Next 16 deprecated `priority`).
   */
  priority?: boolean
  /** `cover` fills the box (default); `contain` shows the whole image (gallery lightbox). */
  fit?: 'cover' | 'contain'
  className?: string
}

/**
 * The only image component in the site (DECISIONS D-016).
 *
 * Fills its parent, which must be `position: relative` and carry an aspect
 * ratio (e.g. `relative aspect-[4/5]`), so the layout never shifts while loading.
 * Resizing/format conversion is done by the source CDN through the global
 * loader (src/lib/image-loader.ts).
 *
 * Phase 3 adds Sanity image objects (crop/hotspot via next-sanity/image) behind
 * this same interface.
 */
export function SiteImage({ image, sizes, priority = false, fit = 'cover', className }: SiteImageProps) {
  return (
    <Image
      src={image.url}
      alt={image.alt}
      fill
      sizes={sizes}
      className={cn(fit === 'cover' ? 'object-cover' : 'object-contain', className)}
      {...(priority ? { loading: 'eager' as const, fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
    />
  )
}
