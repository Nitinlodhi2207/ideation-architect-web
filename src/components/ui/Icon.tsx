import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

/**
 * Line icons drawn for this project: 24×24 grid, 1.5px stroke, round joins.
 * Decorative by default (aria-hidden). Pass `title` only when the icon carries
 * meaning on its own (no visible text next to it).
 */
const ICONS = {
  'arrow-right': <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  'arrow-up-right': <path d="M7 17 17 7M8.5 7H17v8.5" />,
  phone: (
    <path d="M6.6 3.5h2.8l1.6 4.3-2 1.4a11.5 11.5 0 0 0 5.8 5.8l1.4-2 4.3 1.6v2.8a1.8 1.8 0 0 1-1.9 1.8A15.5 15.5 0 0 1 4.8 5.4a1.8 1.8 0 0 1 1.8-1.9z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.8 6.5 8.2 6.5 8.2-6.5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.25 11.75a8.25 8.25 0 0 1-12.1 7.3L3.75 20.25l1.2-4.2a8.25 8.25 0 1 1 15.3-4.3z" />
      <path d="M9.2 8.6c-.1 2.9 3.1 6.1 6 6l.9-1.3-1.9-.9-.8.7a4.4 4.4 0 0 1-2.4-2.4l.7-.8-.9-1.9-1.6.6z" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M12 21s-6.5-5.7-6.5-11.1a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z" />
      <circle cx="12" cy="9.9" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  menu: <path d="M3.5 8.5h17M3.5 15.5h17" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  'chevron-down': <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.75v5.25M12 16.1v.15" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  rupee: <path d="M7 4.5h10M7 9h10M9.5 4.5c4.5 0 4.5 9 0 9H7l7.5 6" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15 9-1.9 4.1L9 15l1.9-4.1z" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 2.75v2.5M12 18.75v2.5M2.75 12h2.5M18.75 12h2.5M5.5 5.5l1.75 1.75M16.75 16.75l1.75 1.75M5.5 18.5l1.75-1.75M16.75 7.25l1.75-1.75" />
    </>
  ),
  plan: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="0.5" />
      <path d="M3.5 11h7v8.5M10.5 14.5h10M14.5 4.5V11" />
    </>
  ),
  home: <path d="M3.5 10.5 12 3.5l8.5 7V20a.5.5 0 0 1-.5.5h-5.5v-5.5h-5v5.5H4a.5.5 0 0 1-.5-.5z" />,
  projects: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="0.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="0.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="0.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="0.5" />
    </>
  ),
  articles: (
    <>
      <path d="M6 3.5h8.5L19 8v12.5a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z" />
      <path d="M14.5 3.5V8H19M8.5 12h7M8.5 15.5h5" />
    </>
  ),
  message: (
    <path d="M4.5 5.5h15a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H9l-4.5 4v-4H4.5a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path d="M15.5 3.5h-2.25A3.75 3.75 0 0 0 9.5 7.25V10H7v3.25h2.5v7.25h3.5v-7.25h2.6l.65-3.25H13V7.5a1 1 0 0 1 1-1h1.5V3.5z" />
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M8 10.5v6M8 7.5v.2M12 16.5v-6M12 12.75a2.25 2.25 0 0 1 4.5 0v3.75" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.75" y="5.5" width="18.5" height="13" rx="3.5" />
      <path d="M10.25 9.25 15.5 12l-5.25 2.75z" />
    </>
  ),
  pinterest: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10.25 18.5 11.75 12M9.5 13.5a3.5 3.5 0 1 1 5.25 1.25c-1.15.8-2.6.15-3-.85" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof ICONS

interface IconProps {
  name: IconName
  className?: string
  /** Accessible name. Omit for decorative icons next to visible text. */
  title?: string
}

export function Icon({ name, className, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-5 shrink-0', className)}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {ICONS[name]}
    </svg>
  )
}
