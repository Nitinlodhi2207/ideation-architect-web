import { type DemoImageKey, demoImages } from './images'

/**
 * Helpers for writing seed documents in the exact shape Sanity stores them
 * (references, image fields, Portable Text), so the same documents work in
 * local demo mode (groq-js) and when imported into a real dataset (Phase 3).
 */

export interface SeedDocument {
  _id: string
  _type: string
  [field: string]: unknown
}

/** Deterministic `_key` for array items (Sanity requires unique keys within an array). */
export function keyed<T extends object>(items: T[], prefix = 'k'): Array<T & { _key: string }> {
  return items.map((item, index) => ({ _key: `${prefix}${index + 1}`, ...item }))
}

/** Reference to another document. */
export function ref(id: string) {
  return { _type: 'reference' as const, _ref: id }
}

/** Array of references (with keys). */
export function refs(ids: string[]) {
  return ids.map((id, index) => ({ _key: `r${index + 1}`, ...ref(id) }))
}

export const imageAssetId = (key: DemoImageKey) => `image-demo-${key}`

/** Image field with alt text; points to a demo image asset document. */
export function image(key: DemoImageKey, alt: string = demoImages[key].alt) {
  return { _type: 'image' as const, asset: ref(imageAssetId(key)), alt }
}

/** Project gallery from demo images; captions say plainly that they are samples. */
export function gallery(keys: DemoImageKey[]) {
  return keyed(
    keys.map((key) => ({ ...image(key), caption: 'Sample photograph', isRender: false })),
    'g',
  )
}

/**
 * Stand-in `sanity.imageAsset` documents for local demo mode. A real dataset
 * gets genuine uploaded assets instead (seed script, Phase 3).
 */
export const demoImageAssets: SeedDocument[] = (Object.keys(demoImages) as DemoImageKey[]).map((key) => ({
  _id: imageAssetId(key),
  _type: 'sanity.imageAsset',
  url: demoImages[key].url,
  source: { name: 'unsplash', url: demoImages[key].url },
}))

type TextPart = string | { text: string; strong?: boolean; href?: string }
type BlockInput =
  | string
  | { h2: string }
  | { h3: string }
  | { li: string | TextPart[] }
  | { parts: TextPart[] }
  | { callout: string }

function toSpansAndMarkDefs(parts: TextPart[], blockKey: string) {
  const markDefs: Array<{ _key: string; _type: 'link'; href: string }> = []
  const children = parts.map((part, idx) => {
    const p = typeof part === 'string' ? { text: part } : part
    const marks: string[] = []
    if (p.strong) marks.push('strong')
    if (p.href) {
      const markKey = `${blockKey}m${markDefs.length + 1}`
      markDefs.push({ _key: markKey, _type: 'link', href: p.href })
      marks.push(markKey)
    }
    return { _type: 'span' as const, _key: `${blockKey}s${idx + 1}`, text: p.text, marks }
  })
  return { markDefs, children }
}

/** Portable Text from plain strings or structured spans: paragraphs, headings, bullet items and callouts. */
export function blocks(...items: BlockInput[]) {
  return items.map((item, index) => {
    const key = `b${index + 1}`
    if (typeof item === 'object' && 'callout' in item) return { _type: 'callout', _key: key, text: item.callout }

    const isBullet = typeof item === 'object' && 'li' in item
    const style =
      typeof item === 'object' && 'h2' in item
        ? 'h2'
        : typeof item === 'object' && 'h3' in item
          ? 'h3'
          : 'normal'

    const parts: TextPart[] =
      typeof item === 'string'
        ? [item]
        : 'h2' in item
          ? [item.h2]
          : 'h3' in item
            ? [item.h3]
            : 'parts' in item
              ? item.parts
              : Array.isArray(item.li)
                ? item.li
                : [item.li]

    const { markDefs, children } = toSpansAndMarkDefs(parts, key)

    return {
      _type: 'block',
      _key: key,
      style,
      ...(isBullet ? { listItem: 'bullet', level: 1 } : {}),
      markDefs,
      children,
    }
  })
}

/** Slug field. */
export const slug = (current: string) => ({ _type: 'slug' as const, current })
