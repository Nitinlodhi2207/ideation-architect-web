import { loadEnvFile } from 'node:process'

import { defineCliConfig } from 'sanity/cli'

try {
  loadEnvFile('.env.local')
} catch {
  // Optional when env vars are supplied by the shell or CI.
}

/**
 * Sanity CLI configuration (typegen, dataset import/export, deploy).
 * Reads the same variables as the website; SANITY_STUDIO_* are accepted too
 * because that is the prefix the Sanity CLI loads from .env files by default.
 */
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET ?? process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  },
})
