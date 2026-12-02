import { Container } from '@/components/ui/Container'
import { Section, type SectionTone } from '@/components/ui/Section'
import { cn } from '@/lib/cn'

import { SectionIntro } from './SectionIntro'

export interface ProcessStep {
  key: string
  title: string
  text?: string | null
}

const COLUMNS: Record<number, string> = {
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-3',
}

interface ProcessStepsProps {
  eyebrow?: string | null
  title: string
  intro?: string | null
  steps: ProcessStep[]
  tone?: SectionTone
}

/**
 * Numbered steps as an ordered list, with large terracotta numerals sitting on
 * a continuous rule (desktop) so the sequence reads as one journey.
 */
export function ProcessSteps({ eyebrow, title, intro, steps, tone }: ProcessStepsProps) {
  if (!steps.length) return null
  return (
    <Section tone={tone}>
      <Container>
        <SectionIntro eyebrow={eyebrow ?? undefined} title={title} intro={intro ?? undefined} />
        <ol className={cn('mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:border-t lg:border-(--rule)', COLUMNS[steps.length] ?? 'lg:grid-cols-4')}>
          {steps.map((step, index) => (
            <li key={step.key} className="relative border-t border-(--rule) pt-6 lg:border-t-0 lg:pt-0">
              <span aria-hidden="true" className="hidden lg:absolute lg:-top-[5px] lg:left-0 lg:block lg:size-[9px] lg:rotate-45 lg:bg-accent" />
              <span aria-hidden="true" className="block font-display text-5xl font-light [font-stretch:115%] text-(--accent-fg) tabular-nums lg:mt-8">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 type-h4">{step.title}</h3>
              {step.text ? <p className="mt-2 text-(--muted-fg)">{step.text}</p> : null}
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
