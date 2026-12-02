'use client'

import { type KeyboardEvent, useRef, useState } from 'react'

import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import type { SiteImageData } from '@/types/site'

import { SiteImage } from './SiteImage'

export interface GalleryItem {
  key: string
  image: SiteImageData
  caption?: string | null
  isRender?: boolean
}

const controlClass = 'inline-flex size-12 items-center justify-center text-on-umber transition-colors hover:bg-umber-line'

/**
 * Project photographs. The images are in the page itself; opening one shows it
 * full screen in a native modal dialog (focus contained, Escape closes, arrow
 * keys move). Renders always carry the "3D render" badge.
 */
export function Gallery({ items, title }: { items: GalleryItem[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : items[index]

  const open = (next: number) => {
    setIndex(next)
    dialogRef.current?.showModal()
  }
  const move = (step: number) => setIndex((value) => ((value ?? 0) + step + items.length) % items.length)
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  return (
    <>
      <ul data-gallery className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {items.map((item, i) => (
          <li key={item.key} className={cn(i % 3 === 0 && 'sm:col-span-2')}>
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                aria-haspopup="dialog"
                className={cn(
                  'group relative block w-full cursor-zoom-in overflow-hidden bg-stone',
                  i % 3 === 0 ? 'aspect-[3/2] lg:aspect-[16/9]' : 'aspect-[4/3]',
                )}
              >
                <SiteImage
                  image={item.image}
                  sizes={i % 3 === 0 ? '(min-width: 1424px) 1344px, 100vw' : '(min-width: 640px) 50vw, 100vw'}
                  className="transition-transform duration-700 ease-soft group-hover:scale-[1.02]"
                />
                {item.isRender ? <Badge className="absolute top-3 left-3">3D render</Badge> : null}
                <span className="sr-only">(open larger image)</span>
              </button>
              {item.caption ? <figcaption className="mt-3 text-sm text-muted">{item.caption}</figcaption> : null}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${title}: photographs`}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        className="surface-umber m-0 h-dvh max-h-none w-full max-w-none bg-umber p-0 text-on-umber"
      >
        {current && index !== null ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 sm:px-6">
              <p role="status" className="text-sm text-on-umber-muted">
                <span className="sr-only">Image </span>
                {index + 1} / {items.length}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()} className={controlClass}>
                <Icon name="close" title="Close" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <SiteImage key={current.key} image={current.image} sizes="100vw" fit="contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
              <button type="button" onClick={() => move(-1)} className={controlClass}>
                <Icon name="arrow-right" title="Previous image" className="rotate-180" />
              </button>
              <p className="flex items-center gap-3 text-center text-sm text-on-umber-muted">
                {current.isRender ? <Badge>3D render</Badge> : null}
                {current.caption}
              </p>
              <button type="button" onClick={() => move(1)} className={controlClass}>
                <Icon name="arrow-right" title="Next image" />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
