import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/lib/cn'

const HEADING_STYLES = {
  hero: 'type-hero',
  display: 'type-display',
  h1: 'type-h1',
  h2: 'type-h2',
  h3: 'type-h3',
  h4: 'type-h4',
} as const

export type HeadingSize = keyof typeof HEADING_STYLES
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

interface HeadingProps extends Omit<ComponentPropsWithoutRef<'h2'>, 'children'> {
  /** Document outline level (h1–h6). Chosen for structure, not looks. */
  level: HeadingLevel
  /** Visual size. Defaults to the matching level. */
  size?: HeadingSize
  children: ReactNode
}

/** Heading with the semantic level and the visual size kept independent (correct outline, flexible design). */
export function Heading({ level, size, className, children, ...rest }: HeadingProps) {
  const Tag = `h${level}` as const
  const visual: HeadingSize = size ?? (level === 1 ? 'h1' : level === 2 ? 'h2' : level === 3 ? 'h3' : 'h4')
  return (
    <Tag className={cn(HEADING_STYLES[visual], className)} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Small uppercase label above headings, led by a short accent rule.
 * Colours follow the surface (light, umber or terracotta).
 */
export function Eyebrow({ className, children, ...rest }: ComponentPropsWithoutRef<'p'>) {
  return (
    <p className={cn('type-eyebrow flex items-center gap-3 text-(--muted-fg)', className)} {...rest}>
      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-(--accent-fg)" />
      <span>{children}</span>
    </p>
  )
}

/** Larger introductory paragraph under a heading. */
export function Lead({ className, ...rest }: ComponentPropsWithoutRef<'p'>) {
  return <p className={cn('type-lead text-(--muted-fg)', className)} {...rest} />
}

/**
 * Renders `text` with the first occurrence of `emphasis` in the accent colour,
 * e.g. "Create a home that defines **who you are**". Editors set the words in the CMS.
 */
export function Emphasized({ text, emphasis }: { text: string; emphasis?: string | null }) {
  const at = emphasis ? text.indexOf(emphasis) : -1
  if (!emphasis || at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <span className="text-(--accent-fg)">{emphasis}</span>
      {text.slice(at + emphasis.length)}
    </>
  )
}
