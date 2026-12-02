import Link from 'next/link'

import { SiteImage } from '@/components/media/SiteImage'
import { Icon } from '@/components/ui/Icon'
import type { SiteImageData } from '@/types/site'

interface ServiceFeatureCardProps {
  title: string
  summary: string
  href: string
  index: number
  image: SiteImageData | null
}

/** Larger service entry with an image, for the services page. One link, whole card clickable. */
export function ServiceFeatureCard({ title, summary, href, index, image }: ServiceFeatureCardProps) {
  return (
    <article className="group relative">
      <div className="relative aspect-[3/2] overflow-hidden bg-stone">
        {image ? (
          <SiteImage
            image={image}
            sizes="(min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className="mt-6 flex gap-5">
        <span aria-hidden="true" className="pt-1.5 font-display text-sm text-accent tabular-nums">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <h2 className="type-h3">
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {title}
            </Link>
          </h2>
          <p className="mt-2 max-w-[34rem] text-muted">{summary}</p>
          <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
            Explore service
            <Icon name="arrow-right" className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  )
}
