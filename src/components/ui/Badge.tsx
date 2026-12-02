import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

const TONES = {
  neutral: 'bg-paper/90 text-ink',
  accent: 'bg-accent-soft text-accent-hover',
} as const

/** Small label, e.g. "3D render" on renders, so they are never mistaken for photographs. */
export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: keyof typeof TONES
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-xs px-2 py-1 text-[0.6875rem] font-medium tracking-[0.08em] uppercase',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
