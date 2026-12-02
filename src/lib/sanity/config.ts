import { publicEnv } from '../env/public'

/**
 * Sanity project settings. Browser-safe (public values only).
 * Relative imports only: sanity.config.ts (bundled by the Sanity CLI) imports this.
 */
export const sanityConfig = {
  projectId: publicEnv.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: publicEnv.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: publicEnv.NEXT_PUBLIC_SANITY_API_VERSION,
} as const

/** False until Midgrow creates the client's Sanity project (local demo mode, ARCHITECTURE §7.3). */
export const isSanityConfigured = Boolean(sanityConfig.projectId)

export const STUDIO_BASE_PATH = '/studio'
