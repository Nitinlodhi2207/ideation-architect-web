/**
 * Search-engine indexing gate (ARCHITECTURE §9.2, DECISIONS D-014).
 *
 * The site may be indexed only when BOTH are true:
 *   1. NEXT_PUBLIC_SITE_INDEXABLE is "true"
 *   2. this is the Vercel production deployment (VERCEL_ENV === "production")
 *
 * Everything else (local dev, local production builds, Vercel previews, and the
 * demo-content period) is noindex. Kept free of `server-only` and path aliases
 * so `next.config.ts` can import it.
 */

export type DeploymentEnv = 'production' | 'preview' | 'development' | undefined

export interface IndexingInputs {
  /** Raw value of NEXT_PUBLIC_SITE_INDEXABLE */
  indexableFlag: string | undefined
  /** Raw value of VERCEL_ENV */
  vercelEnv: string | undefined
}

export function isProductionDeployment(vercelEnv: string | undefined): boolean {
  return vercelEnv === 'production'
}

export function resolveIndexable({ indexableFlag, vercelEnv }: IndexingInputs): boolean {
  return indexableFlag?.trim().toLowerCase() === 'true' && isProductionDeployment(vercelEnv)
}

/** Reads the real environment. Safe in next.config, server code and route handlers. */
export function isIndexable(): boolean {
  return resolveIndexable({
    indexableFlag: process.env.NEXT_PUBLIC_SITE_INDEXABLE,
    vercelEnv: process.env.VERCEL_ENV,
  })
}
