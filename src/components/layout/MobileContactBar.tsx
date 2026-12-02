import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'
import { telHref, whatsappHref } from '@/lib/contact'
import type { ContactInfo, NavLinkItem } from '@/types/site'

const cellClass =
  'flex h-full flex-col items-center justify-center gap-1 text-[0.8125rem] font-medium transition-colors duration-200'

/**
 * Fixed quick-contact bar on phones and tablets (docs/UX_PLAN.md §4):
 * Call · WhatsApp · Enquire, thumb-reachable on every page. Plain links, no
 * JavaScript. Leaves room for the iPhone home indicator. Hidden from `lg` up.
 */
export function MobileContactBar({ contact, cta }: { contact: ContactInfo; cta: NavLinkItem }) {
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid h-16 grid-cols-3">
          {contact.phone ? (
            <li>
              <a href={telHref(contact.phone)} className={`${cellClass} text-ink hover:bg-sand`} data-track="click_phone" data-track-location="mobile_bar">
                <Icon name="phone" />
                Call
              </a>
            </li>
          ) : null}
          {contact.whatsapp ? (
            <li>
              <a
                href={whatsappHref(contact.whatsapp, 'Hello, I would like to discuss a project.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cellClass} border-x border-line text-ink hover:bg-sand`}
                data-track="click_whatsapp"
                data-track-location="mobile_bar"
              >
                <Icon name="whatsapp" />
                WhatsApp
              </a>
            </li>
          ) : null}
          <li className="col-start-3">
            <Link href={cta.href} className={`${cellClass} bg-accent text-white hover:bg-accent-hover`}>
              <Icon name="arrow-right" />
              Enquire
            </Link>
          </li>
        </ul>
      </nav>
      {/* Spacer so the fixed bar never covers the end of the footer. */}
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-umber lg:hidden" />
    </>
  )
}
