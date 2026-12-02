import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'

export interface ServiceCardProps {
  title: string
  summary: string
  href: string
  /** Position in the list, shown as "01", "02"… */
  index: number
  headingLevel?: 2 | 3
}

/**
 * Service entry: numbered, divided by a hairline, no box or rounded card.
 * The whole card is clickable through the title link's overlay, so there is
 * still exactly one link for screen readers and keyboard users.
 */
export function ServiceCard({ title, summary, href, index, headingLevel = 3 }: ServiceCardProps) {
  const HeadingTag = `h${headingLevel}` as const
  return (
    <article className="group relative flex h-full flex-col border-t border-ink/15 pt-6 transition-colors duration-300 hover:border-ink">
      <span className="font-display text-sm text-accent tabular-nums">{String(index).padStart(2, '0')}</span>
      <HeadingTag className="mt-4 type-h3">
        <Link href={href} className="after:absolute after:inset-0 after:content-['']">
          {title}
        </Link>
      </HeadingTag>
      <p className="mt-3 text-muted">{summary}</p>
      <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-ink">
        Explore service
        <Icon name="arrow-right" className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
      </span>
    </article>
  )
}
