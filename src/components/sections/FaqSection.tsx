import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Section, type SectionTone } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading } from '@/components/ui/Typography'

export interface FaqItem {
  key: string
  question: string
  answer: string
}

/**
 * Expandable questions using native <details>/<summary>: keyboard accessible,
 * no JavaScript. Every answer is in the HTML for search and answer engines.
 * FAQPage structured data is intentionally not emitted (DECISIONS D-012).
 */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((item) => (
        <details key={item.key} className="group border-b border-ink/15">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="type-h4">{item.question}</h3>
            <Icon
              name="plus"
              className="mt-1 size-5 text-muted transition-transform duration-300 ease-soft group-open:rotate-45"
            />
          </summary>
          <p className="max-w-[60ch] pr-10 pb-7 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

interface FaqSectionProps {
  eyebrow?: string | null
  title: string
  intro?: string | null
  items: FaqItem[]
  tone?: SectionTone
}

export function FaqSection({ eyebrow, title, intro, items, tone }: FaqSectionProps) {
  if (!items.length) return null
  return (
    <Section tone={tone}>
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <Heading level={2} className="mt-4">
            {title}
          </Heading>
          {intro ? <p className="mt-5 text-muted">{intro}</p> : null}
          <p className="mt-6 text-muted">Have a different question?</p>
          <TextLink href="/contact" className="mt-2">
            Ask us directly
          </TextLink>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={items} />
        </div>
      </Container>
    </Section>
  )
}
