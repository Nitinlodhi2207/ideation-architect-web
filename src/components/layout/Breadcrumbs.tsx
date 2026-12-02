import Link from 'next/link'

import type { NavLinkItem } from '@/types/site'

/**
 * Visible breadcrumb trail. The same items feed BreadcrumbList structured data
 * in Phase 7. The last item is the current page (not a link).
 */
export function Breadcrumbs({ items }: { items: NavLinkItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page" className="text-ink">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="underline-offset-4 hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                  <span aria-hidden="true" className="text-stone">
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
