'use client'

/**
 * Sanity Studio configuration, embedded in the website at /studio
 * (DECISIONS D-001). Marked 'use client' because the Studio runs in the browser
 * and the Next.js page passes this config to a Client Component.
 */
import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { schemaTypes } from './sanity/schemaTypes'
import { sanityConfig, STUDIO_BASE_PATH } from './src/lib/sanity/config'

export default defineConfig({
  name: 'default',
  title: 'Ideation Architect',
  basePath: STUDIO_BASE_PATH,
  // The page at /studio shows a setup notice instead of the Studio while no project is configured.
  projectId: sanityConfig.projectId ?? 'not-configured',
  dataset: sanityConfig.dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool(),
    // GROQ playground for developers only; hidden from content editors.
    ...(process.env.NODE_ENV === 'development' ? [visionTool({ defaultApiVersion: sanityConfig.apiVersion })] : []),
  ],
})
