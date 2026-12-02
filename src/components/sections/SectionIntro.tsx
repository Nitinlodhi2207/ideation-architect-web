import type { ReactNode } from 'react'

import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading } from '@/components/ui/Typography'
import { cn } from '@/lib/cn'
import type { NavLinkItem } from '@/types/site'

interface SectionIntroProps {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  action?: NavLinkItem
  id?: string
  level?: 2 | 3
  className?: string
}

/**
 * Standard opening for a content band: eyebrow + heading on the left,
 * supporting sentence and an optional "see all" link on the right (stacked on phones).
 * Colours follow the surface it sits on.
 */
export function SectionIntro({ eyebrow, title, intro, action, id, level = 2, className }: SectionIntroProps) {
  return (
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10', className)}>
      <div className="lg:col-span-7">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Heading level={level} size="h2" id={id} className="mt-5">
          {title}
        </Heading>
      </div>
      {intro || action ? (
        <div className="lg:col-span-5 lg:pb-1.5">
          {intro ? <p className="max-w-[34rem] text-(--muted-fg)">{intro}</p> : null}
          {action ? (
            <TextLink href={action.href} className="mt-5">
              {action.label}
            </TextLink>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
