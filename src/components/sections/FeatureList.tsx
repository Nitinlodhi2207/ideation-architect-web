import { Container } from '@/components/ui/Container'
import { Section, type SectionTone } from '@/components/ui/Section'
import { cn } from '@/lib/cn'

import { SectionIntro } from './SectionIntro'

interface FeatureListProps {
  eyebrow?: string | null
  title: string
  intro?: string | null
  items: Array<{ key: string; title: string; text?: string | null }>
  tone?: SectionTone
}

/** Short statements side by side (values, reasons, qualities). */
export function FeatureList({ eyebrow, title, intro, items, tone }: FeatureListProps) {
  return (
    <Section tone={tone}>
      <Container>
        <SectionIntro eyebrow={eyebrow ?? undefined} title={title} intro={intro ?? undefined} />
        <ul className={cn('mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2', items.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
          {items.map((item) => (
            <li key={item.key} className="border-t border-ink/15 pt-6">
              <h3 className="type-h4">{item.title}</h3>
              {item.text ? <p className="mt-2 text-muted">{item.text}</p> : null}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
