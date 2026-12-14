import Image from 'next/image'

import { cn } from '@/lib/cn'

interface WordmarkProps {
  className?: string
  /** Dark surfaces (like the umber footer) place the colour logo on a warm-paper badge for contrast. */
  surface?: 'light' | 'dark'
}

/**
 * Official Ideation Architect brand mark (`public/images/ideation-architect-logo.png`).
 * Always placed inside a link with `aria-label="Ideation Architect, home"`, so the image is decorative (`alt=""`).
 */
export function Wordmark({ className, surface = 'light' }: WordmarkProps) {
  const img = (
    <Image
      src="/images/ideation-architect-logo.png"
      alt=""
      width={1080}
      height={575}
      sizes="(min-width: 1024px) 120px, 100px"
      loading="eager"
      className={cn(
        'w-auto object-contain',
        surface === 'dark' ? 'h-9 lg:h-10' : 'h-11 sm:h-12',
        surface === 'light' && className,
      )}
    />
  )

  if (surface === 'dark') {
    return <span className={cn('inline-flex items-center rounded-md bg-paper px-2.5 py-1.5', className)}>{img}</span>
  }

  return img
}
