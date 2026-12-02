import Link from 'next/link'

import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Section, type SectionTone } from '@/components/ui/Section'
import { Eyebrow, Heading } from '@/components/ui/Typography'

interface OtherServicesProps {
  services: Array<{ title: string; slug: string; shortDescription?: string | null }>
  tone?: SectionTone
}

/** Links to every other service: internal linking for visitors and search engines. */
export function OtherServices({ services, tone }: OtherServicesProps) {
  if (!services.length) return null
  return (
    <Section tone={tone} spacing="compact">
      <Container>
        <Eyebrow>Explore</Eyebrow>
        <Heading level={2} size="h3" className="mt-3">
          Other services
        </Heading>
        <ul className="mt-8 grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-ink/15">
              <Link
                href={`/services/${service.slug}`}
                className="group flex items-center justify-between gap-4 py-5 text-lg font-medium"
              >
                {service.title}
                <Icon
                  name="arrow-right"
                  className="size-5 text-muted transition-transform duration-300 ease-soft group-hover:translate-x-1 group-hover:text-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
