import type { ComponentPropsWithoutRef, ElementType } from 'react'

import { cn } from '@/lib/cn'

const TONES = {
  canvas: 'bg-canvas text-ink',
  sand: 'bg-sand text-ink',
  /** Dark earth band: one strong contrast moment per page. */
  umber: 'surface-umber bg-umber text-on-umber',
  /** Terracotta band: reserved for the closing call to action. */
  accent: 'surface-accent bg-accent text-white',
} as const

const SPACING = {
  default: 'py-9 sm:py-14 lg:py-section',
  compact: 'py-6 sm:py-10 lg:py-section-sm',
  none: '',
} as const

export type SectionTone = keyof typeof TONES

type SectionProps<T extends ElementType> = {
  as?: T
  tone?: SectionTone
  spacing?: keyof typeof SPACING
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

/** Vertical rhythm + background tone for a page band. Put a <Container> inside. */
export function Section<T extends ElementType = 'section'>({
  as,
  tone = 'canvas',
  spacing = 'default',
  className,
  ...rest
}: SectionProps<T>) {
  const Tag: ElementType = as ?? 'section'
  return <Tag className={cn(TONES[tone], SPACING[spacing], className)} {...rest} />
}

/** True for the tones that need light-on-dark buttons. */
export const isDarkTone = (tone: SectionTone | undefined) => tone === 'umber' || tone === 'accent'
