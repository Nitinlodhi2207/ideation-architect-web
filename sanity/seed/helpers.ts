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

type BlockInput = string | { h2: string } | { h3: string } | { li: string } | { callout: string }

/** Portable Text from plain strings: paragraphs, headings, bullet items and callouts. */
export function blocks(...items: BlockInput[]) {
  return items.map((item, index) => {
    const key = `b${index + 1}`
    if (typeof item === 'object' && 'callout' in item) return { _type: 'callout', _key: key, text: item.callout }

    const [style, text] =
      typeof item === 'string'
        ? ['normal', item]
        : 'h2' in item
          ? ['h2', item.h2]
          : 'h3' in item
            ? ['h3', item.h3]
            : ['normal', item.li]
    return {
      _type: 'block',
      _key: key,
      style,
      ...(typeof item === 'object' && 'li' in item ? { listItem: 'bullet', level: 1 } : {}),
      markDefs: [],
      children: [{ _type: 'span', _key: `${key}s1`, text, marks: [] }],
    }
  })
}

/** Slug field. */
export const slug = (current: string) => ({ _type: 'slug' as const, current })
