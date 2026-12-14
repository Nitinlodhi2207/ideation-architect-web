import Link from 'next/link'

import { SiteImage } from '@/components/media/SiteImage'
import { cn } from '@/lib/cn'
import type { SiteImageData } from '@/types/site'

export interface ArticleCardProps {
  title: string
  href: string
  excerpt?: string | null
  category?: string | null
  /** Display date, e.g. "10 Nov 2026" */
  date?: string | null
  /** Machine-readable date for <time datetime> */
  dateTime?: string | null
  image: SiteImageData | null
  headingLevel?: 2 | 3
  compactMobile?: boolean
}

/** Article card: 4:5 portrait image, category and date, bold title, short excerpt. Whole card clickable. */
export function ArticleCard({
  title,
  href,
  excerpt,
  category,
  date,
  dateTime,
  image,
  headingLevel = 3,
  compactMobile = false,
}: ArticleCardProps) {
  const HeadingTag = `h${headingLevel}` as const
  return (
    <article className="group relative">
      <div data-article-image className="relative aspect-[4/5] overflow-hidden bg-stone">
        {image ? (
          <SiteImage
            image={image}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
        ) : null}
        {category ? (
          <span className="absolute top-3 left-3 bg-paper/95 px-2 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink uppercase">
            {category}
          </span>
        ) : null}
      </div>
      {date ? (
        <p className={cn('type-eyebrow text-muted', compactMobile ? 'mt-3 lg:mt-5' : 'mt-5')}>
          <time dateTime={dateTime ?? undefined}>{date}</time>
        </p>
      ) : null}
      <HeadingTag
        className={cn(
          compactMobile
            ? 'mt-1.5 line-clamp-2 font-display text-[1rem] leading-snug font-semibold lg:mt-2 lg:line-clamp-none lg:type-h4'
            : 'mt-2 type-h4',
        )}
      >
        <Link href={href} className="decoration-1 underline-offset-[0.2em] group-hover:underline after:absolute after:inset-0 after:content-['']">
          {title}
        </Link>
      </HeadingTag>
      {excerpt ? <p className={cn('mt-2 line-clamp-3 text-muted', compactMobile && 'hidden lg:line-clamp-3 lg:block')}>{excerpt}</p> : null}
    </article>
  )
}
