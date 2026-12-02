import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Icon } from './Icon'

interface TextLinkProps {
  href: string
  children: ReactNode
  className?: string
  /** Arrow after the label for "go to" links (e.g. "All services"). */
  arrow?: boolean
}

/** Understated inline link with an underline that strengthens on hover. */
export function TextLink({ href, children, className, arrow = true }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2 font-medium underline decoration-stone decoration-1 underline-offset-[0.4em]',
        'transition-colors duration-200 hover:decoration-current',
        className,
      )}
    >
      <span>{children}</span>
      {arrow ? (
        <Icon name="arrow-right" className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
      ) : null}
    </Link>
  )
}
