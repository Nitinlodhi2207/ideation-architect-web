import { loadEnvFile } from 'node:process'

import { getCliClient } from 'sanity/cli'

import { demoDocuments } from './demo-content'
import { imageAssetId } from './helpers'
import { type DemoImageKey, demoImages } from './images'

try {
  loadEnvFile('.env.local')
} catch {
  // Optional when env vars are already exported in the shell.
}

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.SANITY_STUDIO_DATASET ?? process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'

if (!projectId) {
  throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID (or SANITY_STUDIO_PROJECT_ID) in .env.local or environment.')
}

const client = getCliClient({ apiVersion: '2026-11-01' }).withConfig({
  projectId,
  dataset,
  ...(process.env.SANITY_API_WRITE_TOKEN ? { token: process.env.SANITY_API_WRITE_TOKEN } : {}),
})

function replaceAssetRefs(value: unknown, assetMap: Map<string, string>): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => replaceAssetRefs(item, assetMap))
  }
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>
    if (obj._type === 'reference' && typeof obj._ref === 'string' && assetMap.has(obj._ref)) {
      return { ...obj, _ref: assetMap.get(obj._ref)! }
    }
    const next: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(obj)) {
      next[key] = replaceAssetRefs(val, assetMap)
    }
    return next
  }
  return value
}

async function ensureDemoAssets(): Promise<Map<string, string>> {
  const assetMap = new Map<string, string>()

  for (const key of Object.keys(demoImages) as DemoImageKey[]) {
    const filename = `${key}.jpg`
    const existingId = await client.fetch<string | null>(
      `*[_type == "sanity.imageAsset" && originalFilename == $filename][0]._id`,
      { filename },
    )

    if (existingId) {
      assetMap.set(imageAssetId(key), existingId)
      console.log(`Reusing image asset ${filename} -> ${existingId}`)
      continue
    }

    const fetchUrl = `${demoImages[key].url}?w=1600&q=80&fm=jpg&fit=max`
    const response = await fetch(fetchUrl)
    if (!response.ok) {
      throw new Error(`Failed to fetch demo image "${key}" from ${fetchUrl} (HTTP ${response.status})`)
    }
    const buffer = Buffer.from(await response.arrayBuffer())
    const asset = await client.assets.upload('image', buffer, {
      filename,
      contentType: 'image/jpeg',
    })
    assetMap.set(imageAssetId(key), asset._id)
    console.log(`Uploaded image asset ${filename} -> ${asset._id}`)
  }

  return assetMap
}

async function run() {
  console.log(`Seeding Sanity project "${projectId}" (dataset: "${dataset}")...`)
  const assetMap = await ensureDemoAssets()

  const docs = demoDocuments
    .filter((doc) => doc._type !== 'sanity.imageAsset')
    .map((doc) => replaceAssetRefs(doc, assetMap) as (typeof demoDocuments)[number])

  const tx = client.transaction()
  for (const doc of docs) {
    tx.createOrReplace(doc)
  }
  await tx.commit()

  console.log(`Seeded ${docs.length} documents and ${assetMap.size} image assets successfully.`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
