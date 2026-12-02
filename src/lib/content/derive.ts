import type { PortableTextBlock } from 'next-sanity'

/** Small pure helpers used by the page templates. */

/** Fictional demo documents carry a visible "Sample" label until they are replaced (D-013). */
export const isDemoDocument = (id: string) => id.replace(/^drafts\./, '').startsWith('demo-')

const WORDS_PER_MINUTE = 200

/** Whole minutes to read a rich-text body (at least 1). */
export function readingMinutes(body: PortableTextBlock[] | null | undefined): number {
  const words = (body ?? [])
    .flatMap((block) => (Array.isArray(block.children) ? block.children : []))
    .map((child) => (typeof child.text === 'string' ? child.text : ''))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

/** Video id from a YouTube watch, share, shorts or embed URL; null for anything else. */
export function youtubeId(url: string | null | undefined): string | null {
  if (!url) return null
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  const host = parsed.hostname.replace(/^(www|m)\./, '')
  let id: string | null | undefined
  if (host === 'youtu.be') id = parsed.pathname.split('/')[1]
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = parsed.searchParams.get('v') ?? parsed.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null
}

/** Instagram post/reel link, or null if it is not an https instagram.com URL. */
export function instagramUrl(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && /^(www\.)?instagram\.com$/.test(parsed.hostname) ? parsed.href : null
  } catch {
    return null
  }
}

const STATUS_LABELS: Record<string, string> = {
  completed: 'Completed',
  underConstruction: 'Under construction',
  concept: 'Concept',
}

export const projectStatusLabel = (status: string | null | undefined) => (status ? (STATUS_LABELS[status] ?? null) : null)

export type VideoSource =
  | { kind: 'youtube'; embedUrl: string; vertical: boolean; label: 'YouTube' }
  | { kind: 'instagram'; embedUrl: string; vertical: true; label: 'Instagram' }
  | { kind: 'vimeo'; embedUrl: string; vertical: false; label: 'Vimeo' }
  | { kind: 'file'; src: string; vertical: false; label: 'Video' }

/**
 * Turns an editor-supplied video link into a safe embed. Supports YouTube
 * (watch, share, shorts), Instagram reels and posts, Vimeo, and https links to
 * .mp4/.webm files. Anything else returns null and is not shown.
 */
export function parseVideo(url: string | null | undefined): VideoSource | null {
  if (!url) return null
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  if (parsed.protocol !== 'https:') return null
  const host = parsed.hostname.replace(/^(www|m)\./, '')

  const yt = youtubeId(url)
  if (yt) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1`,
      vertical: parsed.pathname.startsWith('/shorts/'),
      label: 'YouTube',
    }
  }
  if (host === 'instagram.com') {
    const match = parsed.pathname.match(/^\/(reel|reels|p|tv)\/([\w-]{5,40})\/?$/)
    if (!match) return null
    const type = match[1] === 'p' ? 'p' : 'reel'
    return { kind: 'instagram', embedUrl: `https://www.instagram.com/${type}/${match[2]}/embed/`, vertical: true, label: 'Instagram' }
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = parsed.pathname.match(/(\d{6,12})/)?.[1]
    return id ? { kind: 'vimeo', embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`, vertical: false, label: 'Vimeo' } : null
  }
  if (/\.(mp4|webm)$/i.test(parsed.pathname)) return { kind: 'file', src: parsed.href, vertical: false, label: 'Video' }
  return null
}
