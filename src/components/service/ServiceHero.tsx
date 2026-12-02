import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { SiteImage } from '@/components/media/SiteImage'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow, Heading, Lead } from '@/components/ui/Typography'
import { whatsappHref } from '@/lib/contact'
import type { ContactInfo, NavLinkItem, SiteImageData } from '@/types/site'

interface ServiceHeroProps {
  title: string
  summary?: string | null
  image: SiteImageData | null
  breadcrumbs: NavLinkItem[]
  enquiryHref: string
  contact: ContactInfo
  whatsAppMessage: string
}

/** Service page opening: breadcrumbs, title + summary with the two main actions, then a wide image (LCP on desktop). */
export function ServiceHero({ title, summary, image, breadcrumbs, enquiryHref, contact, whatsAppMessage }: ServiceHeroProps) {
  return (
    <section className="bg-canvas">
      <Container className="pt-8 sm:pt-10">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <Eyebrow>Service</Eyebrow>
            <Heading level={1} className="mt-4">
              {title}
            </Heading>
            {summary ? <Lead className="mt-6 max-w-[40rem]">{summary}</Lead> : null}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch xl:flex-row xl:justify-end">
            <ButtonLink href={enquiryHref} variant="accent" size="lg" icon="arrow-right">
              Enquire about this service
            </ButtonLink>
            {contact.whatsapp ? (
              <ButtonLink
                href={whatsappHref(contact.whatsapp, whatsAppMessage)}
                variant="outline"
                size="lg"
                icon="whatsapp"
                iconPosition="start"
                data-track="click_whatsapp"
                data-track-location="service_hero"
              >
                WhatsApp
              </ButtonLink>
            ) : null}
          </div>
        </div>
        <div className="relative mt-12 aspect-[4/3] overflow-hidden bg-stone sm:aspect-[16/9] lg:aspect-[21/9]">
          {image ? <SiteImage image={image} sizes="(min-width: 1424px) 1344px, 100vw" priority /> : null}
        </div>
      </Container>
    </section>
  )
}
