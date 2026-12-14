import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { isDarkTone, Section, type SectionTone } from '@/components/ui/Section'
import { Eyebrow, Heading, Lead } from '@/components/ui/Typography'
import { cn } from '@/lib/cn'
import { telHref, whatsappHref } from '@/lib/contact'
import type { ContactInfo, NavLinkItem } from '@/types/site'

interface CtaBandProps {
  eyebrow?: string | null
  title: string
  text?: string | null
  primaryCta: NavLinkItem
  contact: ContactInfo
  showWhatsApp?: boolean
  showPhone?: boolean
  /** Pre-filled WhatsApp message, e.g. mentioning the service the visitor is reading about. */
  whatsAppMessage?: string
  tone?: SectionTone
  compactMobile?: boolean
}

/**
 * Closing invitation at the end of every page: form, WhatsApp or call
 * (docs/UX_PLAN.md §3). On the terracotta band it is the boldest moment on the page.
 */
export function CtaBand({
  eyebrow,
  title,
  text,
  primaryCta,
  contact,
  showWhatsApp = true,
  showPhone = true,
  whatsAppMessage = 'Hello, I would like to discuss a project.',
  tone = 'accent',
  compactMobile = false,
}: CtaBandProps) {
  const dark = isDarkTone(tone)
  return (
    <Section tone={tone} aria-labelledby="cta-band-heading">
      <Container className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <Heading level={2} size="display" id="cta-band-heading" className="mt-2 lg:mt-5">
            {title}
          </Heading>
          {text ? <Lead className={cn('mt-3 max-w-[36rem] lg:mt-6', compactMobile && 'hidden lg:block')}>{text}</Lead> : null}
        </div>
        {/* Main action on its own row; WhatsApp and Call share the row below, at every width. */}
        <div className="grid grid-cols-2 gap-2.5 sm:max-w-md lg:col-span-5 lg:ml-auto lg:w-full lg:gap-3">
          <ButtonLink href={primaryCta.href} variant={dark ? 'light' : 'accent'} size="lg" icon="arrow-right" className="col-span-2">
            {primaryCta.label}
          </ButtonLink>
          {showWhatsApp && contact.whatsapp ? (
            <ButtonLink
              href={whatsappHref(contact.whatsapp, whatsAppMessage)}
              variant={dark ? 'outline-light' : 'outline'}
              size="lg"
              icon="whatsapp"
              iconPosition="start"
              data-track="click_whatsapp"
              data-track-location="cta_band"
            >
              WhatsApp
            </ButtonLink>
          ) : null}
          {showPhone && contact.phone ? (
            <ButtonLink
              href={telHref(contact.phone)}
              variant={dark ? 'outline-light' : 'outline'}
              size="lg"
              icon="phone"
              iconPosition="start"
              data-track="click_phone"
              data-track-location="cta_band"
            >
              Call
            </ButtonLink>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}
