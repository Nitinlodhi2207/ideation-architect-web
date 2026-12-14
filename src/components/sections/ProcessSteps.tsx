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
  compactMobile?: boolean
}

/**
 * Numbered steps as an ordered list, with large terracotta numerals sitting on
 * a continuous rule (desktop) so the sequence reads as one journey.
 * Horizontal swipe strip on phones.
 */
export function ProcessSteps({ eyebrow, title, intro, steps, tone, compactMobile = false }: ProcessStepsProps) {
  if (!steps.length) return null
  return (
    <Section tone={tone}>
      <Container>
        <SectionIntro eyebrow={eyebrow ?? undefined} title={title} intro={intro ?? undefined} compactMobile={compactMobile} />
        <ol
          className={cn(
            '-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:mt-16 lg:border-t lg:border-(--rule) [&::-webkit-scrollbar]:hidden',
            COLUMNS[steps.length] ?? 'lg:grid-cols-4',
          )}
        >
          {steps.map((step, index) => (
            <li
              key={step.key}
              className="relative w-[58%] shrink-0 snap-start border border-(--rule) bg-paper/60 p-4 sm:w-auto sm:border-0 sm:border-t sm:bg-transparent sm:p-0 sm:pt-6 lg:border-t-0"
            >
              <span aria-hidden="true" className="hidden lg:absolute lg:-top-[5px] lg:left-0 lg:block lg:size-[9px] lg:rotate-45 lg:bg-accent" />
              <span aria-hidden="true" className="block font-display text-3xl font-light [font-stretch:115%] text-(--accent-fg) tabular-nums sm:text-5xl lg:mt-8">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 type-h4 sm:mt-5">{step.title}</h3>
              {step.text ? <p className={cn('mt-2 text-(--muted-fg)', compactMobile && 'hidden lg:block')}>{step.text}</p> : null}
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
