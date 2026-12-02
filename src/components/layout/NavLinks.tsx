'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/cn'
import type { NavLinkItem } from '@/types/site'

/** True when `pathname` is `href` or inside it (e.g. /services/architecture is inside /services). */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function NavList({ items, pathname }: { items: NavLinkItem[]; pathname: string | null }) {
  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => {
        const active = pathname !== null && isActivePath(pathname, item.href)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative py-2 text-[0.9375rem] font-medium transition-colors duration-200',
                'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300',
                active ? 'text-ink after:scale-x-100' : 'text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100',
              )}
            >
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Desktop primary navigation with the current section marked (aria-current).
 * Reads the URL, so under Cache Components it must sit inside <Suspense>
 * (see Header); `NavLinksFallback` renders the same links without the marker.
 */
export function NavLinks({ items }: { items: NavLinkItem[] }) {
  return <NavList items={items} pathname={usePathname()} />
}

export function NavLinksFallback({ items }: { items: NavLinkItem[] }) {
  return <NavList items={items} pathname={null} />
}
