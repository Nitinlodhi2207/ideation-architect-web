import { loadEnvFile } from 'node:process'

import { getCliClient } from 'sanity/cli'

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

async function run() {
  const ids = await client.fetch<string[]>(`*[_id match "demo-*" || _id in path("drafts.demo-*")]._id`)
  if (ids.length === 0) {
    console.log('No demo documents found to delete.')
    return
  }

  const tx = client.transaction()
  for (const id of ids) {
    tx.delete(id)
  }
  await tx.commit()
  console.log(`Deleted ${ids.length} demo documents from "${projectId}/${dataset}".`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
