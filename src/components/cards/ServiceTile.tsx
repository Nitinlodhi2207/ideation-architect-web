import Link from 'next/link'

import { SiteImage } from '@/components/media/SiteImage'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import type { SiteImageData } from '@/types/site'

interface ServiceTileProps {
  index: number
  title: string
  summary: string
  href: string
  image: SiteImageData | null
  compactMobile?: boolean
}

/** Corner crop marks, as on an architectural drawing sheet. */
function CropMarks() {
  const mark = 'pointer-events-none absolute size-4 border-accent-on-dark transition-all duration-300 ease-soft'
  return (
    <>
      <span aria-hidden="true" className={`${mark} -top-px -left-px border-t-2 border-l-2 group-hover:size-6`} />
      <span aria-hidden="true" className={`${mark} -top-px -right-px border-t-2 border-r-2 group-hover:size-6`} />
      <span aria-hidden="true" className={`${mark} -bottom-px -left-px border-b-2 border-l-2 group-hover:size-6`} />
      <span aria-hidden="true" className={`${mark} -right-px -bottom-px border-r-2 border-b-2 group-hover:size-6`} />
    </>
  )
}

/**
 * Service tile for the dark services grid: a framed card with drawing-sheet
 * crop marks, photograph, number, title and summary. One link per tile.
 */
export function ServiceTile({ index, title, summary, href, image, compactMobile = false }: ServiceTileProps) {
  return (
    <article className="group relative flex h-full flex-col border border-(--rule) bg-white/[0.03] p-2.5 transition-colors duration-300 hover:bg-white/[0.06] sm:p-4">
      <CropMarks />
      <div className="relative aspect-[16/10] overflow-hidden bg-umber-line sm:aspect-[4/3]">
        {image ? (
          <SiteImage
            image={image}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="transition-transform duration-700 ease-soft group-hover:scale-[1.05]"
          />
        ) : null}
        <span className="absolute top-0 left-0 bg-umber px-2.5 py-1.5 font-display text-xs font-semibold text-accent-on-dark tabular-nums sm:px-3 sm:py-2 sm:text-sm">
          {String(index).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-3 pb-1 sm:px-2 sm:pt-5 sm:pb-2">
        <h3 className={cn(compactMobile ? 'type-h4 lg:type-h3' : 'type-h3')}>
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        <p className={cn('mt-2 text-[0.9375rem] text-(--muted-fg)', compactMobile && 'hidden lg:block')}>{summary}</p>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-semibold text-accent-on-dark sm:pt-5 sm:text-sm">
          Explore service
          <Icon name="arrow-right" className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
