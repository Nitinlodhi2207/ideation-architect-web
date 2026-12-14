import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Section, type SectionTone } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading } from '@/components/ui/Typography'
import { cn } from '@/lib/cn'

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
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 sm:gap-6 sm:py-5 lg:py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1rem] font-semibold leading-snug lg:type-h4">{item.question}</h3>
            <Icon
              name="plus"
              className="mt-0.5 size-5 text-muted transition-transform duration-300 ease-soft group-open:rotate-45 lg:mt-1"
            />
          </summary>
          <p className="max-w-[60ch] pr-8 pb-4 text-sm text-muted lg:pr-10 lg:pb-7 lg:text-base">{item.answer}</p>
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
  compactMobile?: boolean
}

export function FaqSection({ eyebrow, title, intro, items, tone, compactMobile = false }: FaqSectionProps) {
  if (!items.length) return null
  return (
    <Section tone={tone}>
      <Container className="grid gap-5 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <Heading level={2} className="mt-2 lg:mt-4">
            {title}
          </Heading>
          {intro ? <p className="mt-4 hidden text-muted lg:block">{intro}</p> : null}
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 lg:mt-6 lg:block">
            <p className={cn('text-sm text-muted lg:text-base', compactMobile && 'hidden lg:block')}>Have a different question?</p>
            <TextLink href="/contact" className="lg:mt-2">
              Ask us directly
            </TextLink>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={items} />
        </div>
      </Container>
    </Section>
  )
}
