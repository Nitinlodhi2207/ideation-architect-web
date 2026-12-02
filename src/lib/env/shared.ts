import { z } from 'zod'

/**
 * Helpers shared by the public and server env schemas.
 * Placeholder env files contain empty strings, so empty/whitespace values are
 * treated as "not set".
 */
export const emptyToUndefined = (value: unknown): unknown =>
  typeof value === 'string' && value.trim() === '' ? undefined : value

/** Optional trimmed string; "" counts as unset. */
export const optionalString = () => z.preprocess(emptyToUndefined, z.string().trim().optional())

/** Optional http(s) URL; "" counts as unset. */
export const optionalUrl = () =>
  z.preprocess(emptyToUndefined, z.url({ protocol: /^https?$/ }).optional())

/** "true"/"false" (also 1/0, yes/no, on/off) with a default; "" counts as unset. */
export const booleanFlag = (defaultValue: boolean) =>
  z.preprocess(emptyToUndefined, z.stringbool().optional()).transform((v) => v ?? defaultValue)

/**
 * Parses an env object and throws a readable error that names the invalid
 * variables WITHOUT echoing their values (they may be secrets).
 */
export function parseEnv<S extends z.ZodType>(schema: S, raw: Record<string, unknown>, label: string): z.output<S> {
  const result = schema.safeParse(raw)
  if (result.success) return result.data

  const problems = result.error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n')
  throw new Error(`Invalid ${label} environment variables:\n${problems}\nSee .env.example for the expected format.`)
}
