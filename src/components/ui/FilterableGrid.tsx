'use client'

import { type ReactNode, useState } from 'react'

import { cn } from '@/lib/cn'

export interface FilterableItem {
  key: string
  category: string | null
  node: ReactNode
}

interface FilterableGridProps {
  items: FilterableItem[]
  /** Names the filter group for screen readers, e.g. "Filter projects by type". */
  label: string
  /** Counted in announcements, e.g. ["project", "projects"]. */
  noun: [singular: string, plural: string]
  columns?: 2 | 3
}

/**
 * Category filter over a list that is fully rendered on the server. Without
 * JavaScript every item is listed and the filter buttons are hidden.
 */
export function FilterableGrid({ items, label, noun, columns = 3 }: FilterableGridProps) {
  const [active, setActive] = useState<string | null>(null)
  const categories = [...new Set(items.flatMap((item) => item.category ?? []))]
  const visible = items.filter((item) => active === null || item.category === active)

  return (
    <>
      {categories.length > 1 ? (
        <div role="group" aria-label={label} className="mb-12 flex flex-wrap gap-2 noscript:hidden">
          {[null, ...categories].map((category) => (
            <button
              key={category ?? 'all'}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={cn(
                'h-11 rounded-xs border px-5 text-[0.9375rem] font-medium transition-colors duration-200',
                active === category ? 'border-ink bg-ink text-canvas' : 'border-subtle text-ink hover:border-ink',
              )}
            >
              {category ?? 'All'}
            </button>
          ))}
        </div>
      ) : null}
      <p role="status" className="sr-only">
        {active ? `${visible.length} ${visible.length === 1 ? noun[0] : noun[1]} shown` : ''}
      </p>
      <ul className={cn('grid gap-x-8 gap-y-14 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>
        {items.map((item) => (
          <li key={item.key} hidden={!visible.includes(item)}>
            {item.node}
          </li>
        ))}
      </ul>
    </>
  )
}
