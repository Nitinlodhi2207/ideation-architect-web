import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Section, type SectionTone } from '@/components/ui/Section'
import { Eyebrow, Heading } from '@/components/ui/Typography'

interface ServiceIncludedProps {
  deliverables: string[]
  benefits: Array<{ key: string; title: string; text?: string | null }>
  tone?: SectionTone
}

/** "What you receive" checklist and "Why it matters" benefits, in one band. */
export function ServiceIncluded({ deliverables, benefits, tone = 'sand' }: ServiceIncludedProps) {
  if (!deliverables.length && !benefits.length) return null
  return (
    <Section tone={tone}>
      <Container>
        {deliverables.length ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Eyebrow>What&apos;s included</Eyebrow>
              <Heading level={2} className="mt-4">
                What you receive
              </Heading>
            </div>
            <ul className="grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-10 lg:col-span-7 lg:col-start-6">
              {deliverables.map((item) => (
                <li key={item} className="flex gap-3 border-b border-ink/15 py-4">
                  <Icon name="check" className="mt-0.5 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {benefits.length ? (
          <div className={deliverables.length ? 'mt-section-sm' : undefined}>
            <Heading level={2} size="h3">
              Why it matters
            </Heading>
            <ul className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-3">
              {benefits.map((benefit) => (
                <li key={benefit.key} className="border-t border-ink/15 pt-6">
                  <h3 className="type-h4">{benefit.title}</h3>
                  {benefit.text ? <p className="mt-2 text-muted">{benefit.text}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </Section>
  )
}
