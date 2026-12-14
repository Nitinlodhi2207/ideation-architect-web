import { Container } from '@/components/ui/Container'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Section, type SectionTone } from '@/components/ui/Section'
import { Eyebrow, Heading } from '@/components/ui/Typography'
import { cn } from '@/lib/cn'

const PILLAR_ICONS: Record<string, IconName> = {
  budget: 'rupee',
  vastu: 'compass',
  climate: 'sun',
  drawings: 'plan',
}

export interface PillarItem {
  key: string
  title: string
  text?: string | null
  /** One of: budget, vastu, climate, drawings. Unknown values show the plan icon. */
  icon?: string | null
}

interface PillarsProps {
  eyebrow?: string | null
  title: string
  items: PillarItem[]
  tone?: SectionTone
  compactMobile?: boolean
}

/**
 * "Why choose us" set out as a blueprint sheet: a fine drawing grid, each
 * reason in its own cell with a line icon and a dimension-line label, and a
 * title block like the corner of a drawing. Horizontal swipe row on phones.
 */
export function Pillars({ eyebrow, title, items, tone, compactMobile = false }: PillarsProps) {
  if (!items.length) return null
  return (
    <Section tone={tone}>
      <Container>
        <div className="relative border border-ink/25 bg-paper">
          {/* Title block */}
          <div className="grid gap-3 border-b border-ink/25 bg-paper p-4 sm:p-8 lg:grid-cols-12 lg:items-end lg:gap-4 lg:p-10">
            <div className="lg:col-span-8">
              {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
              <Heading level={2} className="mt-2 sm:mt-4 lg:mt-5">
                {title}
              </Heading>
            </div>
            <dl className="hidden text-xs tracking-[0.12em] text-muted uppercase lg:col-span-4 lg:grid lg:grid-cols-2 lg:border-l lg:border-ink/25 lg:pl-6">
              <dt>Sheet</dt>
              <dd className="text-ink">A-01</dd>
              <dt>Location</dt>
              <dd className="text-ink">Bhopal</dd>
            </dl>
          </div>

          <ol className="flex snap-x snap-mandatory scroll-px-0 gap-px overflow-x-auto bg-ink/25 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
            {items.map((item, index) => (
              <li
                key={item.key}
                className="relative w-[68%] shrink-0 snap-start bg-paper p-4 sm:w-auto sm:p-8 bg-[linear-gradient(to_right,rgb(154_74_43/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(154_74_43/0.07)_1px,transparent_1px)] bg-[size:24px_24px]"
              >
                <div className="flex items-center gap-2.5 text-accent sm:gap-3">
                  <span className="flex size-10 items-center justify-center border border-accent/40 bg-canvas sm:size-12">
                    <Icon name={PILLAR_ICONS[item.icon ?? ''] ?? 'plan'} className="size-5 sm:size-6" />
                  </span>
                  {/* Dimension line with the item number */}
                  <span aria-hidden="true" className="flex flex-1 items-center gap-2 text-xs font-semibold tabular-nums">
                    <span className="h-3 w-px bg-accent/60" />
                    <span className="h-px flex-1 bg-accent/60" />
                    {String(index + 1).padStart(2, '0')}
                    <span className="h-px flex-1 bg-accent/60" />
                    <span className="h-3 w-px bg-accent/60" />
                  </span>
                </div>
                <h3 className={cn(compactMobile ? 'mt-4 type-h4 sm:mt-6 lg:type-h3' : 'mt-6 type-h3')}>{item.title}</h3>
                {item.text ? <p className={cn('mt-2 text-muted', compactMobile && 'hidden lg:block')}>{item.text}</p> : null}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
