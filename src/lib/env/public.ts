import { z } from 'zod'

import { booleanFlag, emptyToUndefined, optionalString, optionalUrl, parseEnv } from './shared'

/**
 * Public (browser-safe) environment variables.
 *
 * Each variable is read with a literal `process.env.NEXT_PUBLIC_X` expression so
 * Next.js can inline it into client bundles. This module uses relative imports
 * only, because sanity.config.ts (bundled by the Sanity CLI) depends on it.
 */
export const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optionalUrl(),
  NEXT_PUBLIC_VERCEL_URL: optionalString(),
  NEXT_PUBLIC_SITE_INDEXABLE: booleanFlag(false),
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .regex(/^[a-z0-9-]+$/, 'must contain only lowercase letters, digits and hyphens')
      .optional(),
  ),
  NEXT_PUBLIC_SANITY_DATASET: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .regex(/^[a-z0-9_-]+$/, 'must contain only lowercase letters, digits, "_" and "-"')
      .default('production'),
  ),
  NEXT_PUBLIC_SANITY_API_VERSION: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'must be a date like 2026-11-01')
      .default('2026-11-01'),
  ),
  NEXT_PUBLIC_GTM_ID: z.preprocess(
    emptyToUndefined,
    z.string().regex(/^GTM-[A-Z0-9]+$/, 'must look like GTM-XXXXXXX').optional(),
  ),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: optionalString(),
})

export type PublicEnv = z.output<typeof publicEnvSchema>

export function parsePublicEnv(raw: Record<string, unknown>): PublicEnv {
  return parseEnv(publicEnvSchema, raw, 'public')
}

export const publicEnv: PublicEnv = parsePublicEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_VERCEL_URL: process.env.NEXT_PUBLIC_VERCEL_URL,
  NEXT_PUBLIC_SITE_INDEXABLE: process.env.NEXT_PUBLIC_SITE_INDEXABLE,
  NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
  NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
  NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
})
