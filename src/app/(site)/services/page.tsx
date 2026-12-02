import type { Metadata } from 'next'

import { ServiceFeatureCard } from '@/components/cards/ServiceFeatureCard'
import { PageHeader } from '@/components/sections/PageHeader'
import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { Container } from '@/components/ui/Container'
import { toImage } from '@/lib/content/mappers'
import { basicMetadata } from '@/lib/content/metadata'
import { getIndexPage, getServices } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getIndexPage('index-services')
  return basicMetadata(page?.seo, page?.title ?? 'Services', page?.intro)
}

export default async function ServicesPage() {
  const [page, services, site] = await Promise.all([getIndexPage('index-services'), getServices(), getSiteLayout()])
  const title = page?.title ?? 'Services'

  return (
    <>
      <PageHeader
        eyebrow={page?.eyebrow}
        title={title}
        intro={page?.intro}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />
      <Container className="pt-14 pb-section">
        {services.length ? (
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
            {services.map((service, index) =>
              service.title && service.slug ? (
                <li key={service.slug}>
                  <ServiceFeatureCard
                    index={index + 1}
                    title={service.title}
                    summary={service.shortDescription ?? ''}
                    href={`/services/${service.slug}`}
                    image={toImage(service.image)}
                  />
                </li>
              ) : null,
            )}
          </ul>
        ) : (
          <p className="text-muted">Our services will be listed here soon. Please contact us in the meantime.</p>
        )}
      </Container>
      <SectionRenderer sections={page?.sections ?? []} contact={site.contact} />
    </>
  )
}
