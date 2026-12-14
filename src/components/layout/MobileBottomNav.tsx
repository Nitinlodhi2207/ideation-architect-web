'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'

import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

import { isActivePath } from './NavLinks'

interface MobileNavTab {
  label: string
  href: string
  icon: IconName
  activeText: string
  activeBadge: string
  activeBar: string
  idleIcon: string
}

export const MOBILE_NAV_TABS: ReadonlyArray<MobileNavTab> = [
  {
    label: 'Home',
    href: '/',
    icon: 'home',
    activeText: 'text-[#8fd0ff]',
    activeBadge: 'border-[#7cc4fa]/45 bg-[#7cc4fa]/18 text-[#8fd0ff]',
    activeBar: 'before:bg-[#7cc4fa]',
    idleIcon: 'text-[#7cc4fa]/75',
  },
  {
    label: 'Services',
    href: '/services',
    icon: 'plan',
    activeText: 'text-[#f0a57f]',
    activeBadge: 'border-[#e6956c]/45 bg-[#e6956c]/18 text-[#f0a57f]',
    activeBar: 'before:bg-[#e6956c]',
    idleIcon: 'text-[#e6956c]/75',
  },
  {
    label: 'Projects',
    href: '/projects',
    icon: 'projects',
    activeText: 'text-[#f2cd82]',
    activeBadge: 'border-[#e8c06f]/45 bg-[#e8c06f]/18 text-[#f2cd82]',
    activeBar: 'before:bg-[#e8c06f]',
    idleIcon: 'text-[#e8c06f]/75',
  },
  {
    label: 'Articles',
    href: '/blog',
    icon: 'articles',
    activeText: 'text-[#84dfc4]',
    activeBadge: 'border-[#6fd4b5]/45 bg-[#6fd4b5]/18 text-[#84dfc4]',
    activeBar: 'before:bg-[#6fd4b5]',
    idleIcon: 'text-[#6fd4b5]/75',
  },
  {
    label: 'Contact',
    href: '/contact',
    icon: 'message',
    activeText: 'text-[#f8ad88]',
    activeBadge: 'border-[#f29b72]/45 bg-[#f29b72]/18 text-[#f8ad88]',
    activeBar: 'before:bg-[#f29b72]',
    idleIcon: 'text-[#f29b72]/75',
  },
]

function BottomNavList({ pathname }: { pathname: string | null }) {
  return (
    <ul className="relative grid h-[4.25rem] grid-cols-5">
      {MOBILE_NAV_TABS.map((tab) => {
        const active = pathname !== null && isActivePath(pathname, tab.href)
        return (
          <li key={tab.href} className="min-w-0">
            <Link
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group relative flex h-full flex-col items-center justify-center gap-1 px-1 transition-colors duration-200 focus-visible:-outline-offset-2',
                'before:absolute before:top-0 before:left-1/2 before:h-[2.5px] before:w-6 before:-translate-x-1/2 before:rounded-b-full before:transition-opacity before:duration-200',
                active
                  ? cn('font-semibold before:opacity-100', tab.activeText, tab.activeBar)
                  : 'font-medium text-[#c5d0dc] before:opacity-0 hover:text-white',
              )}
            >
              <span
                className={cn(
                  'flex h-7 w-10 items-center justify-center rounded-lg border transition-all duration-200',
                  active
                    ? tab.activeBadge
                    : cn('border-transparent bg-transparent group-hover:border-white/15 group-hover:bg-white/[0.06] group-hover:text-white', tab.idleIcon),
                )}
              >
                <Icon name={tab.icon} className="size-[1.125rem]" />
              </span>
              <span className="truncate text-[0.6875rem] leading-none tracking-[0.02em]">{tab.label}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function ActiveBottomNavList() {
  return <BottomNavList pathname={usePathname()} />
}

/**
 * Sticky architectural-themed bottom tab navigation for phones and tablets:
 * floating blueprint-and-terracotta dock with drawing-sheet grid, crop ticks,
 * and mixed-colour active badges for Home · Services · Projects · Articles · Contact.
 * Hidden from `lg` up; leaves room for the iPhone home indicator.
 */
export function MobileBottomNav() {
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-2.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto relative mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[linear-gradient(115deg,#152232_0%,#193138_52%,#28201b_100%)] text-white shadow-[0_10px_28px_rgba(12,18,26,0.34)] [--focus-ring:#ffffff]"
        >
          {/* Multi-tone top drafting line: blueprint cyan -> terracotta -> architectural brass */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,#58b4e8_0%,#d98b62_50%,#e4b863_100%)]"
          />
          {/* Fine blueprint grid texture */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:14px_14px]"
          />
          {/* Corner drawing-sheet crop marks */}
          <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 size-2 border-t border-l border-[#e4b863]/70" />
          <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 size-2 border-t border-r border-[#58b4e8]/70" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 size-2 border-b border-l border-[#e4b863]/70" />
          <span aria-hidden="true" className="pointer-events-none absolute right-1.5 bottom-1.5 size-2 border-r border-b border-[#58b4e8]/70" />

          {/* Reading pathname inside Suspense keeps the static shell prerendered under Cache Components. */}
          <Suspense fallback={<BottomNavList pathname={null} />}>
            <ActiveBottomNavList />
          </Suspense>
        </nav>
      </div>
      {/* Spacer so the floating bar never covers the end of the footer. */}
      <div aria-hidden="true" className="h-[calc(5.25rem+env(safe-area-inset-bottom))] bg-umber lg:hidden" />
    </>
  )
}
