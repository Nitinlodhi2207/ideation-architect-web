import Link from 'next/link'

import { SiteImage } from '@/components/media/SiteImage'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import type { SiteImageData } from '@/types/site'

export interface ProjectCardProps {
  title: string
  href: string
  image: SiteImageData | null
  category?: string
  location?: string
  /** Optional facts, e.g. ["2025", "2,400 sq ft", "G+1"]. */
  facts?: string[]
  /** True when the cover image is a 3D render, not a photograph. */
  isRender?: boolean
  /** Portrait (default) for grids; landscape for featured rows. */
  aspect?: 'portrait' | 'landscape'
  sizes?: string
  headingLevel?: 2 | 3
  compactMobile?: boolean
}

/** Project tile: large image, quiet meta line, serif title. Whole card clickable via the title link. */
export function ProjectCard({
  title,
  href,
  image,
  category,
  location,
  facts,
  isRender = false,
  aspect = 'portrait',
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  headingLevel = 3,
  compactMobile = false,
}: ProjectCardProps) {
  const HeadingTag = `h${headingLevel}` as const
  const meta = [category, location].filter(Boolean).join(' · ')

  return (
    <article className="group relative">
      <div
        className={cn(
          'relative overflow-hidden bg-stone',
          aspect === 'portrait' ? (compactMobile ? 'aspect-[4/3] lg:aspect-[4/5]' : 'aspect-[4/5]') : 'aspect-[3/2]',
        )}
      >
        {image ? (
          <SiteImage
            image={image}
            sizes={sizes}
            className="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
        ) : null}
        {isRender ? <Badge className="absolute top-3 left-3">3D render</Badge> : null}
      </div>
      {meta ? <p className={cn('type-eyebrow text-muted', compactMobile ? 'mt-3 truncate lg:mt-5' : 'mt-5')}>{meta}</p> : null}
      <HeadingTag className={cn(compactMobile ? 'mt-1 type-h4 leading-snug lg:mt-2 lg:type-h3' : 'mt-2 type-h3')}>
        <Link href={href} className="after:absolute after:inset-0 after:content-[''] group-hover:underline decoration-1 underline-offset-[0.2em]">
          {title}
        </Link>
      </HeadingTag>
      {facts?.length ? (
        <p className={cn('text-sm text-muted', compactMobile ? 'mt-1 truncate text-xs lg:mt-2 lg:text-sm' : 'mt-2')}>
          {facts.join('  ·  ')}
        </p>
      ) : null}
    </article>
  )
}
