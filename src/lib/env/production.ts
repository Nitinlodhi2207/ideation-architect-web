/**
 * Build-time checks for the Vercel production deployment (ARCHITECTURE §11).
 * Called from next.config.ts, so a misconfigured production build fails early
 * with a clear message instead of serving broken canonicals or no content.
 *
 * Enquiry delivery is deliberately NOT checked here: a missing SMTP/Zoho setup
 * must not take the whole site down. The enquiry pipeline refuses "log" mode in
 * production at submission time, and `npm run check:launch` reports it.
 *
 * Relative imports only (imported by next.config.ts).
 */

export interface ProductionEnvInputs {
  VERCEL_ENV: string | undefined
  NEXT_PUBLIC_SITE_URL: string | undefined
  NEXT_PUBLIC_SANITY_PROJECT_ID: string | undefined
}

export function findProductionEnvProblems(env: ProductionEnvInputs): string[] {
  if (env.VERCEL_ENV !== 'production') return []
  const problems: string[] = []
  if (!env.NEXT_PUBLIC_SITE_URL?.trim()) {
    problems.push('NEXT_PUBLIC_SITE_URL is required (canonical URLs, sitemap and structured data depend on it).')
  }
  if (!env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim()) {
    problems.push('NEXT_PUBLIC_SANITY_PROJECT_ID is required (production never falls back to demo content).')
  }
  return problems
}

export function assertProductionEnv(env: ProductionEnvInputs = process.env as unknown as ProductionEnvInputs): void {
  const problems = findProductionEnvProblems(env)
  if (problems.length > 0) {
    throw new Error(`Production build blocked by missing configuration:\n  - ${problems.join('\n  - ')}`)
  }
}
