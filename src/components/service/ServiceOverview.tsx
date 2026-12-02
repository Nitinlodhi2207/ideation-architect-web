import type { PortableTextBlock } from 'next-sanity'

import { RichText } from '@/components/portable-text/RichText'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading } from '@/components/ui/Typography'

interface ServiceOverviewProps {
  heading: string
  body: PortableTextBlock[] | null
  atAGlance: { label: string; value: string }[]
  enquiryHref: string
}

/**
 * "What is …?" explanation (AEO: question heading + direct answer) beside an
 * "At a glance" panel that stays in view on desktop with the enquiry action.
 */
export function ServiceOverview({ heading, body, atAGlance, enquiryHref }: ServiceOverviewProps) {
  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow>Overview</Eyebrow>
          <Heading level={2} className="mt-4">
            {heading}
          </Heading>
          <RichText value={body} className="mt-8 max-w-measure type-lead" />
        </div>

        {atAGlance.length ? (
          <aside aria-labelledby="at-a-glance" className="lg:col-span-4 lg:col-start-9">
            <div className="border border-ink/15 bg-paper p-6 sm:p-8 lg:sticky lg:top-[calc(var(--spacing-header)+2rem)]">
              <h2 id="at-a-glance" className="type-eyebrow text-muted">
                At a glance
              </h2>
              <dl className="mt-6 space-y-5">
                {atAGlance.map((item) => (
                  <div key={item.label} className="border-t border-ink/10 pt-5 first:border-t-0 first:pt-0">
                    <dt className="text-sm font-medium text-ink">{item.label}</dt>
                    <dd className="mt-1 text-muted">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink href={enquiryHref} variant="primary" className="mt-8 w-full">
                Discuss your project
              </ButtonLink>
              <TextLink href="/projects" className="mt-5 text-sm">
                See our projects
              </TextLink>
            </div>
          </aside>
        ) : null}
      </Container>
    </Section>
  )
}
