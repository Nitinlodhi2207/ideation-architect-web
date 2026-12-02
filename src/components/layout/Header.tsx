import Link from 'next/link'
import { Suspense } from 'react'

import { Wordmark } from '@/components/brand/Wordmark'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { telHref } from '@/lib/contact'
import type { ContactInfo, NavLinkItem } from '@/types/site'

import { MobileNav } from './MobileNav'
import { NavLinks, NavLinksFallback } from './NavLinks'

export interface HeaderProps {
  items: NavLinkItem[]
  /** Service links for the mobile menu; comes from the Sanity service collection. */
  services: NavLinkItem[]
  contact: ContactInfo
  cta: NavLinkItem
}

/** Sticky site header: solid warm background with a hairline divider (no blur or glass effects). */
export function Header({ items, services, contact, cta }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex h-header items-center justify-between gap-6">
        <Link href="/" aria-label="Ideation Architect, home" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          {/* The active marker needs the URL; the fallback keeps the header in the static shell. */}
          <Suspense fallback={<NavLinksFallback items={items} />}>
            <NavLinks items={items} />
          </Suspense>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          {contact.phone ? (
            <a
              href={telHref(contact.phone)}
              className="hidden items-center gap-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink xl:inline-flex"
              data-track="click_phone"
              data-track-location="header"
            >
              <Icon name="phone" className="size-[1.125rem]" />
              {contact.phone}
            </a>
          ) : null}
          <ButtonLink href={cta.href} variant="primary">
            {cta.label}
          </ButtonLink>
        </div>

        <MobileNav items={items} services={services} contact={contact} cta={cta} />
      </Container>
    </header>
  )
}
