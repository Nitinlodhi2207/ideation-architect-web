import Link from 'next/link'

import { Wordmark } from '@/components/brand/Wordmark'
import { Container } from '@/components/ui/Container'
import { Icon, type IconName } from '@/components/ui/Icon'
import { mailtoHref, telHref, whatsappHref } from '@/lib/contact'
import { getCurrentYear } from '@/lib/date'
import type { ContactInfo, NavLinkItem, SocialLink } from '@/types/site'

const SOCIAL_LABELS: Record<SocialLink['platform'], string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  pinterest: 'Pinterest',
}

export interface FooterProps {
  blurb: string
  services: NavLinkItem[]
  studioLinks: NavLinkItem[]
  legalLinks: NavLinkItem[]
  contact: ContactInfo
  socials: SocialLink[]
  cta: NavLinkItem
}

const linkClass = 'text-on-umber transition-colors duration-200 hover:text-white hover:underline underline-offset-4'

function FooterHeading({ children }: { children: string }) {
  return <h2 className="type-eyebrow text-on-umber-muted">{children}</h2>
}

function shortLegalLabel(label: string): string {
  return label.replace(/\s+policy$/i, '')
}

function ContactButton({ href, icon, label, track, external }: { href: string; icon: IconName; label: string; track: string; external?: boolean }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      data-track={track}
      data-track-location="footer"
      className="inline-flex size-9 items-center justify-center rounded-full border border-umber-line text-on-umber transition-colors hover:border-accent hover:bg-accent hover:text-white sm:size-10"
    >
      <Icon name={icon} className="size-4 sm:size-5" />
    </a>
  )
}

/**
 * Compact footer: never taller than 40% of the screen (checked by an e2e test).
 * Phones: logo with call / WhatsApp / email buttons, compact links (incl. short Privacy)
 * above a single copyright + social icons row.
 * Desktop: brand, services, studio links and contact details in one band.
 */
export async function Footer({ blurb, services, studioLinks, legalLinks, contact, socials }: FooterProps) {
  const year = await getCurrentYear()

  return (
    <footer className="surface-umber bg-umber text-on-umber">
      <Container className="pt-4 pb-3.5 lg:pt-8 lg:pb-5">
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-10">
          {/* Brand, plus quick contact buttons on phones and tablets */}
          <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:block">
            <Link href="/" aria-label="Ideation Architect, home" className="inline-block">
              <Wordmark surface="dark" />
            </Link>
            <p className="mt-3 hidden max-w-xs text-sm text-on-umber-muted lg:block">{blurb}</p>
            <div className="flex gap-1.5 lg:hidden">
              {contact.phone ? <ContactButton href={telHref(contact.phone)} icon="phone" label={`Call ${contact.phone}`} track="click_phone" /> : null}
              {contact.whatsapp ? (
                <ContactButton
                  href={whatsappHref(contact.whatsapp, 'Hello, I would like to discuss a project.')}
                  icon="whatsapp"
                  label="Message us on WhatsApp"
                  track="click_whatsapp"
                  external
                />
              ) : null}
              {contact.email ? <ContactButton href={mailtoHref(contact.email)} icon="mail" label={`Email ${contact.email}`} track="click_email" /> : null}
            </div>
          </div>

          {/* Desktop: all services in two columns */}
          <nav aria-label="Footer services" className="hidden lg:col-span-4 lg:block">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Studio links: compact wrapping line on phones (with short legal link above socials), column on desktop */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <span className="hidden lg:block">
              <FooterHeading>Studio</FooterHeading>
            </span>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm lg:mt-3 lg:block lg:space-y-1">
              <li className="lg:hidden">
                <Link href="/services" className={linkClass}>
                  Services
                </Link>
              </li>
              {studioLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((item) => (
                <li key={item.href} className="lg:hidden">
                  <Link href={item.href} aria-label={item.label} className={linkClass}>
                    {shortLegalLabel(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop: contact details */}
          <address className="hidden text-sm not-italic lg:col-span-3 lg:block">
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-3 space-y-1">
              {contact.phone ? (
                <li>
                  <a href={telHref(contact.phone)} className={linkClass} data-track="click_phone" data-track-location="footer">
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact.whatsapp ? (
                <li>
                  <a
                    href={whatsappHref(contact.whatsapp, 'Hello, I would like to discuss a project.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                    data-track="click_whatsapp"
                    data-track-location="footer"
                  >
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {contact.email ? (
                <li>
                  <a href={mailtoHref(contact.email)} className={`${linkClass} break-all`} data-track="click_email" data-track-location="footer">
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact.addressLines?.length ? <li className="text-on-umber-muted">{contact.addressLines.join(', ')}</li> : null}
            </ul>
          </address>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-umber-line pt-3 text-xs text-on-umber-muted lg:mt-6 lg:pt-4">
          <p>© {year} Ideation Architect</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {socials.length ? (
              <ul className="flex items-center gap-1.5 lg:gap-2" aria-label="Social media">
                {socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={SOCIAL_LABELS[social.platform]}
                      title={SOCIAL_LABELS[social.platform]}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-umber-line text-on-umber transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white lg:size-9"
                    >
                      <Icon name={social.platform} className="size-3.5 lg:size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            {legalLinks.length ? (
              <ul className="hidden flex-wrap items-center gap-x-4 gap-y-1 lg:flex">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Container>
    </footer>
  )
}
