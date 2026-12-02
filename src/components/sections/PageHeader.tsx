import type { ReactNode } from 'react'

import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Container } from '@/components/ui/Container'
import { Eyebrow, Heading, Lead } from '@/components/ui/Typography'
import type { NavLinkItem } from '@/types/site'

interface PageHeaderProps {
  eyebrow?: ReactNode
  title: string
  intro?: string | null
  breadcrumbs: NavLinkItem[]
  /** Extra line under the intro, e.g. date and author. */
  children?: ReactNode
}

/** Opening of every page below the homepage: breadcrumbs, label, h1, introduction. */
export function PageHeader({ eyebrow, title, intro, breadcrumbs, children }: PageHeaderProps) {
  return (
    <Container className="pt-8 sm:pt-10">
      <Breadcrumbs items={breadcrumbs} />
      <div className="mt-10 max-w-[56rem]">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Heading level={1} className="mt-4">
          {title}
        </Heading>
        {intro ? <Lead className="mt-6 max-w-[40rem]">{intro}</Lead> : null}
        {children}
      </div>
    </Container>
  )
}
