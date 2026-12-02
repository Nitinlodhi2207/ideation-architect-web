'use client'

import Link from 'next/link'
import { useRef } from 'react'

import { Wordmark } from '@/components/brand/Wordmark'
import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { telHref, whatsappHref } from '@/lib/contact'
import type { ContactInfo, NavLinkItem } from '@/types/site'

interface MobileNavProps {
  items: NavLinkItem[]
  services: NavLinkItem[]
  contact: ContactInfo
  cta: NavLinkItem
}

/**
 * Full-screen menu for phones and tablets, built on the native modal <dialog>:
 * focus is contained while open, Escape closes it, and focus returns to the
 * Menu button afterwards. The footer repeats all links for visitors without JS.
 *
 * Every link closes the menu on click. It deliberately does not read the URL
 * (usePathname), which would force a Suspense boundary under Cache Components.
 */
export function MobileNav({ items, services, contact, cta }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-controls="site-menu"
        className="-mr-2 inline-flex h-12 items-center gap-2 px-2 text-[0.9375rem] font-medium lg:hidden"
      >
        <Icon name="menu" />
        <span>Menu</span>
      </button>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-canvas p-0 text-ink lg:hidden"
      >
        <div className="flex min-h-full flex-col px-4 pb-10 sm:px-6">
          <div className="flex h-header items-center justify-between border-b border-line">
            <Link href="/" onClick={close} aria-label="Ideation Architect, home">
              <Wordmark />
            </Link>
            <button
              type="button"
              onClick={close}
              className="-mr-2 inline-flex h-12 items-center gap-2 px-2 text-[0.9375rem] font-medium"
            >
              <Icon name="close" />
              <span>Close</span>
            </button>
          </div>

          <nav aria-label="Menu" className="pt-6">
            <ul>
              {items.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex items-center justify-between py-3.5 type-h3"
                  >
                    {item.label}
                    <Icon name="arrow-right" className="size-5 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact actions sit high in the menu so they are visible without scrolling (lead generation). */}
          <div className="grid grid-cols-2 gap-3 pt-8">
            <ButtonLink href={cta.href} variant="accent" size="lg" onClick={close} className="col-span-2">
              {cta.label}
            </ButtonLink>
            {contact.whatsapp ? (
              <ButtonLink
                href={whatsappHref(contact.whatsapp, 'Hello, I would like to discuss a project.')}
                variant="outline"
                icon="whatsapp"
                iconPosition="start"
                data-track="click_whatsapp"
                data-track-location="mobile_menu"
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
                data-track-location="mobile_menu"
              >
                Call us
              </ButtonLink>
            ) : null}
          </div>

          {services.length > 0 ? (
            <nav aria-label="Services" className="pt-10">
              <p className="type-eyebrow text-muted">Services</p>
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link href={service.href} onClick={close} className="block py-2.5 text-base text-ink-soft">
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </dialog>
    </>
  )
}
