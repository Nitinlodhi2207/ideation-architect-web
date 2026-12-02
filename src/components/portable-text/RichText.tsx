import { PortableText, type PortableTextBlock, type PortableTextComponents, toPlainText } from 'next-sanity'
import Link from 'next/link'

import { SiteImage } from '@/components/media/SiteImage'
import { cn } from '@/lib/cn'

/** "When should you start?" → "when-should-you-start", so sections can be linked to. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Only these schemes may appear in editor-supplied links. */
function safeHref(value: unknown): string | null {
  if (typeof value !== 'string') return null
  if (value.startsWith('/') && !value.startsWith('//')) return value
  return /^(https?:|mailto:|tel:)/i.test(value) ? value : null
}

/**
 * Renders Sanity rich text with the design system's type styles. Internal
 * links use next/link; external links open in a new tab.
 */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children, value }) => (
      <h2 id={headingId(toPlainText(value))} className="type-h3 mt-12 scroll-mt-28 text-ink first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => <h3 className="type-h4 mt-10 text-ink first:mt-0">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent pl-5 font-display text-xl text-ink">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-5 marker:text-accent">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-2 pl-5 marker:text-muted">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    link: ({ value, children }) => {
      const href = safeHref(value?.href)
      if (!href) return <>{children}</>
      const className = 'text-ink underline decoration-stone underline-offset-[0.2em] hover:decoration-current'
      return href.startsWith('/') ? (
        <Link href={href} className={className}>
          {children}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {children}
        </a>
      )
    },
  },
  types: {
    callout: ({ value }) => (
      <aside className="border-l-2 border-accent bg-accent-soft px-6 py-5 text-ink">
        <p>{value.text}</p>
      </aside>
    ),
    image: ({ value }) =>
      value.url ? (
        <figure className="my-10 max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden bg-stone">
            <SiteImage image={{ url: value.url, alt: value.alt ?? '' }} sizes="(min-width: 1024px) 720px, 100vw" />
          </div>
          {value.caption ? <figcaption className="mt-3 text-sm text-muted">{value.caption}</figcaption> : null}
        </figure>
      ) : null,
  },
}

export function RichText({ value, className }: { value: PortableTextBlock[] | null | undefined; className?: string }) {
  if (!value?.length) return null
  return (
    <div className={cn('space-y-5 text-ink-soft [&_p]:leading-[1.75]', className)}>
      <PortableText value={value} components={components} />
    </div>
  )
}
