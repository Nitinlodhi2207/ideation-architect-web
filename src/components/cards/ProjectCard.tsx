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
}: ProjectCardProps) {
  const HeadingTag = `h${headingLevel}` as const
  const meta = [category, location].filter(Boolean).join(' · ')

  return (
    <article className="group relative">
      <div className={cn('relative overflow-hidden bg-stone', aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[3/2]')}>
        {image ? (
          <SiteImage
            image={image}
            sizes={sizes}
            className="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
        ) : null}
        {isRender ? <Badge className="absolute top-3 left-3">3D render</Badge> : null}
      </div>
      {meta ? <p className="mt-5 type-eyebrow text-muted">{meta}</p> : null}
      <HeadingTag className="mt-2 type-h3">
        <Link href={href} className="after:absolute after:inset-0 after:content-[''] group-hover:underline decoration-1 underline-offset-[0.2em]">
          {title}
        </Link>
      </HeadingTag>
      {facts?.length ? (
        <p className="mt-2 text-sm text-muted">{facts.join('  ·  ')}</p>
      ) : null}
    </article>
  )
}
