import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Icon, type IconName } from './Icon'

const VARIANTS = {
  /** Default call to action: dark ink block. */
  primary: 'bg-ink text-canvas hover:bg-ink-soft',
  /** The one key conversion action per view (e.g. "Start your project"). */
  accent: 'bg-accent text-white hover:bg-accent-hover',
  /** Secondary action on light backgrounds. */
  outline: 'border border-ink text-ink hover:bg-ink hover:text-canvas',
  /** Primary action on the dark umber surface. */
  light: 'bg-on-umber text-umber hover:bg-white',
  /** Secondary action on the dark umber surface. */
  'outline-light': 'border border-on-umber/75 text-on-umber hover:border-on-umber hover:bg-on-umber hover:text-umber',
} as const

const SIZES = {
  md: 'h-12 px-6 text-[0.9375rem]',
  lg: 'h-14 px-7 text-base',
} as const

export type ButtonVariant = keyof typeof VARIANTS
export type ButtonSize = keyof typeof SIZES

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2.5 rounded-xs font-medium whitespace-nowrap',
    'transition-colors duration-200 ease-soft disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
}

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: IconName
  iconPosition?: 'start' | 'end'
  children: ReactNode
}

function Content({ icon, iconPosition = 'end', children }: Pick<CommonProps, 'icon' | 'iconPosition' | 'children'>) {
  const iconEl = icon ? <Icon name={icon} className="size-[1.125rem]" /> : null
  return (
    <>
      {iconPosition === 'start' ? iconEl : null}
      <span>{children}</span>
      {iconPosition === 'end' ? iconEl : null}
    </>
  )
}

type ButtonLinkProps = CommonProps & Omit<ComponentPropsWithoutRef<'a'>, 'children'> & { href: string }

/**
 * A link styled as a button. Internal paths use next/link; tel:, mailto: and
 * external URLs use a plain <a> (external ones open in a new tab).
 */
export function ButtonLink({ href, variant, size, icon, iconPosition, className, children, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className)
  const content = (
    <Content icon={icon} iconPosition={iconPosition}>
      {children}
    </Content>
  )
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  const isWeb = /^https?:\/\//.test(href)
  return (
    <a href={href} className={classes} {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {content}
    </a>
  )
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<'button'>, 'children'>

export function Button({ variant, size, icon, iconPosition, className, type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </button>
  )
}
