'use client'

import { useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { parseVideo } from '@/lib/content/derive'
import type { SiteImageData } from '@/types/site'

import { SiteImage } from './SiteImage'

interface VideoCardProps {
  url: string
  /** What the video shows, e.g. "Walkthrough". Announced to screen readers. */
  title: string
  poster: SiteImageData | null
  /** Shown above the title, e.g. the project name. */
  caption?: string
  /** Reels are vertical; on the homepage strip every card uses the reel shape. */
  shape?: 'reel' | 'wide'
  sizes?: string
}

/**
 * A reel or hosted video (Instagram, YouTube, Vimeo or an .mp4 link). Shows the
 * project photograph with a play button; nothing loads from the video platform
 * until the visitor presses play. Plays in a full-screen modal dialog: focus is
 * contained, Escape closes it, and closing removes the player so audio stops.
 */
export function VideoCard({ url, title, poster, caption, shape = 'reel', sizes = '(min-width: 1024px) 25vw, 70vw' }: VideoCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const source = parseVideo(url)
  if (!source) return null

  const show = () => {
    setOpen(true)
    dialogRef.current?.showModal()
  }

  return (
    <figure className="group">
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className={cn('relative block w-full overflow-hidden bg-umber', shape === 'reel' ? 'aspect-[9/16]' : 'aspect-video')}
      >
        {poster ? (
          <SiteImage
            image={{ ...poster, alt: '' }}
            sizes={sizes}
            className="opacity-85 transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
          />
        ) : null}
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(30_26_22/0.8))]" />
        <span className="absolute top-3 left-3 bg-paper/95 px-2 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink uppercase">
          {source.label}
        </span>
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 ease-soft group-hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className="ml-1 size-6" fill="currentColor" aria-hidden="true">
            <path d="M7 4.5v15l12-7.5z" />
          </svg>
        </span>
        <span className="absolute inset-x-0 bottom-0 p-4 text-left text-on-umber">
          {caption ? <span className="block text-xs tracking-[0.12em] text-on-umber-muted uppercase">{caption}</span> : null}
          <span className="mt-1 block font-semibold">
            <span className="sr-only">Play video: </span>
            {title}
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={() => setOpen(false)}
        className="surface-umber m-0 h-dvh max-h-none w-full max-w-none bg-umber p-0 text-on-umber"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
            <p className="truncate text-sm text-on-umber-muted">{title}</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex size-12 shrink-0 items-center justify-center hover:bg-umber-line"
            >
              <Icon name="close" title="Close video" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-6">
            {open ? (
              <div
                className={cn(
                  'relative max-h-full w-full',
                  source.vertical ? 'aspect-[9/16] max-w-[min(26rem,calc((100dvh-6rem)*9/16))]' : 'aspect-video max-w-[min(72rem,calc((100dvh-6rem)*16/9))]',
                )}
              >
                {source.kind === 'file' ? (
                  <video src={source.src} controls autoPlay playsInline className="absolute inset-0 size-full bg-black">
                    <track kind="captions" />
                  </video>
                ) : (
                  <iframe
                    src={source.embedUrl}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 size-full border-0 bg-black"
                  />
                )}
              </div>
            ) : null}
          </div>
        </div>
      </dialog>
      <a href={url} target="_blank" rel="noopener noreferrer" className="sr-only focus:not-sr-only focus:mt-2 focus:inline-block focus:underline">
        Open on {source.label}
      </a>
    </figure>
  )
}
