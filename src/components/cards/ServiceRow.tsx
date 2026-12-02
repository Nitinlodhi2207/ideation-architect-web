import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'

interface ServiceRowProps {
  index: number
  title: string
  summary: string
  href: string
  headingLevel?: 2 | 3
}

/**
 * Large full-width service row for the dark services band: number, title,
 * summary and an arrow that fills with terracotta on hover. One link per row.
 */
export function ServiceRow({ index, title, summary, href, headingLevel = 3 }: ServiceRowProps) {
  const HeadingTag = `h${headingLevel}` as const
  return (
    <article className="group relative grid gap-3 border-t border-(--rule) py-8 transition-colors duration-300 sm:grid-cols-12 sm:items-center sm:gap-6 lg:py-10">
      <span aria-hidden="true" className="font-display text-lg text-(--accent-fg) tabular-nums sm:col-span-1">
        {String(index).padStart(2, '0')}
      </span>
      <HeadingTag className="type-h2 sm:col-span-6 lg:col-span-6">
        <Link
          href={href}
          className="transition-colors duration-300 group-hover:text-(--accent-fg) after:absolute after:inset-0 after:content-['']"
        >
          {title}
        </Link>
      </HeadingTag>
      <p className="max-w-[30rem] text-(--muted-fg) sm:col-span-4 lg:col-span-4">{summary}</p>
      <span
        aria-hidden="true"
        className="hidden size-12 items-center justify-center rounded-full border border-(--rule) transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:col-span-1 sm:flex sm:justify-self-end"
      >
        <Icon name="arrow-up-right" className="size-5" />
      </span>
    </article>
  )
}
