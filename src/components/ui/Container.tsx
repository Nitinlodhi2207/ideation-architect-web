import type { ComponentPropsWithoutRef, ElementType } from 'react'

import { cn } from '@/lib/cn'

type ContainerProps<T extends ElementType> = {
  as?: T
  width?: 'site' | 'narrow'
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

/**
 * Horizontal layout boundary. Gutters: 16px phone, 24px tablet, 40px desktop.
 * `site` = 1344px content width; `narrow` = 736px (forms, long text).
 */
export function Container<T extends ElementType = 'div'>({ as, width = 'site', className, ...rest }: ContainerProps<T>) {
  const Tag: ElementType = as ?? 'div'
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-10',
        width === 'site' ? 'max-w-[calc(var(--container-site)+5rem)]' : 'max-w-[calc(var(--container-narrow)+5rem)]',
        className,
      )}
      {...rest}
    />
  )
}
