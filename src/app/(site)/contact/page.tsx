import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { PageHeader } from '@/components/sections/PageHeader'
import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Icon, type IconName } from '@/components/ui/Icon'
import { mailtoHref, telHref, whatsappHref } from '@/lib/contact'
import { basicMetadata } from '@/lib/content/metadata'
import { getIndexPage } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getIndexPage('index-contact')
  return basicMetadata(page?.seo, page?.title ?? 'Contact', page?.intro)
}

function Detail({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <div className="border-t border-ink/15 py-5 pl-9">
      <dt className="relative text-sm text-muted">
        <Icon name={icon} className="absolute top-0.5 -left-9 text-accent" />
        {label}
      </dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  )
}

/** Two ways to get in touch: direct contact (first on phones) and the enquiry form. */
export default async function ContactPage() {
  const [page, site] = await Promise.all([getIndexPage('index-contact'), getSiteLayout()])
  const { contact } = site
  const services = site.services.map((service) => ({ value: service.href.replace('/services/', ''), label: service.label }))
  const linkClass = 'underline decoration-stone underline-offset-[0.3em] hover:decoration-current'

  return (
    <>
      <PageHeader
        eyebrow={page?.eyebrow}
        title={page?.title ?? 'Contact'}
        intro={page?.intro}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
      <Container className="grid gap-14 pt-14 pb-section lg:grid-cols-12 lg:gap-12">
        <section aria-labelledby="direct-contact" className="lg:col-span-4">
          <h2 id="direct-contact" className="type-h3">
            Talk to us
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {contact.whatsapp ? (
              <ButtonLink
                href={whatsappHref(contact.whatsapp, 'Hello, I would like to discuss a project.')}
                variant="primary"
                icon="whatsapp"
                iconPosition="start"
                data-track="click_whatsapp"
                data-track-location="contact"
              >
                WhatsApp
              </ButtonLink>
            ) : null}
            {contact.phone ? (
              <ButtonLink
                href={telHref(contact.phone)}
                variant="outline"
                icon="phone"
                iconPosition="start"
                data-track="click_phone"
                data-track-location="contact"
              >
                Call
              </ButtonLink>
            ) : null}
          </div>
          <dl className="mt-8 border-b border-ink/15">
            {contact.phone ? (
              <Detail icon="phone" label="Phone">
                <a href={telHref(contact.phone)} className={linkClass} data-track="click_phone" data-track-location="contact">
                  {contact.phone}
                </a>
              </Detail>
            ) : null}
            {contact.email ? (
              <Detail icon="mail" label="Email">
                <a
                  href={mailtoHref(contact.email)}
                  className={`${linkClass} break-all`}
                  data-track="click_email"
                  data-track-location="contact"
                >
                  {contact.email}
                </a>
              </Detail>
            ) : null}
            {contact.addressLines?.length ? (
              <Detail icon="map-pin" label="Studio">
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                {contact.mapUrl ? (
                  <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-2 inline-block`}>
                    Open in Google Maps
                  </a>
                ) : null}
              </Detail>
            ) : null}
            {contact.hours ? (
              <Detail icon="clock" label="Hours">
                {contact.hours}
              </Detail>
            ) : null}
          </dl>
        </section>

        <section aria-labelledby="enquiry-form" className="lg:col-span-7 lg:col-start-6">
          <h2 id="enquiry-form" className="type-h3">
            Send an enquiry
          </h2>
          <div className="mt-6">
            <EnquiryForm services={services} />
          </div>
        </section>
      </Container>
      <SectionRenderer sections={page?.sections ?? []} contact={contact} />
    </>
  )
}
