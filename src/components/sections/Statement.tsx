import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section, type SectionTone } from '@/components/ui/Section'
import { Emphasized, Eyebrow } from '@/components/ui/Typography'

interface StatementProps {
  eyebrow?: string | null
  text: string
  emphasis?: string | null
  link?: { label: string; href: string } | null
  tone?: SectionTone
}

/** Flowing sine-wave contour lines, like air or water passing a building. Purely decorative. */
function Waves() {
  const lines = Array.from({ length: 9 }, (_, i) => i)
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full text-accent"
    >
      {lines.map((i) => {
        const y = 60 + i * 34
        const a = 18 + i * 3
        return (
          <path
            key={i}
            d={`M0 ${y} C 150 ${y - a}, 300 ${y + a}, 450 ${y} S 750 ${y - a}, 900 ${y} S 1100 ${y + a}, 1200 ${y}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity={0.1 + (i % 3) * 0.06}
          />
        )
      })}
    </svg>
  )
}

/**
 * About-the-studio statement in a framed panel with sine-wave contour lines:
 * one focused sentence and one action. The waves sit behind the text at low
 * strength, so the sentence stays at full contrast.
 */
export function Statement({ eyebrow, text, emphasis, link, tone }: StatementProps) {
  return (
    <Section tone={tone} spacing="compact">
      <Container>
        <div className="relative isolate overflow-hidden border border-(--rule) bg-paper px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <Waves />
          <div className="relative grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3 lg:pt-2">{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}</div>
            <div className="lg:col-span-9">
              <p className="type-statement">
                <Emphasized text={text} emphasis={emphasis} />
              </p>
              {link ? (
                <ButtonLink href={link.href} variant="primary" icon="arrow-right" className="mt-8 w-full sm:w-auto lg:mt-10">
                  {link.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
