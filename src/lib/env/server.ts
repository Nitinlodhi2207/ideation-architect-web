import 'server-only'

import { z } from 'zod'

import { booleanFlag, emptyToUndefined, optionalString, optionalUrl, parseEnv } from './shared'

/**
 * Server-only environment variables (secrets and integration settings).
 * Importing this file from a Client Component fails the build (`server-only`).
 *
 * Optional integrations (email, Zoho, Turnstile, Upstash) switch themselves off
 * when unset. Production-only requirements are checked at build time
 * (see ./production.ts, called from next.config.ts), so a missing integration
 * never crashes pages at runtime.
 */
export const serverEnvSchema = z.object({
    VERCEL_ENV: z.preprocess(emptyToUndefined, z.enum(['production', 'preview', 'development']).optional()),

    // Sanity (server side)
    SANITY_API_READ_TOKEN: optionalString(),
    SANITY_REVALIDATE_SECRET: z.preprocess(
      emptyToUndefined,
      z.string().min(16, 'must be at least 16 characters').optional(),
    ),

    // Enquiry delivery (ARCHITECTURE §8.6)
    ENQUIRY_DELIVERY_MODE: z.preprocess(emptyToUndefined, z.enum(['live', 'log']).default('log')),
    ENQUIRY_SEND_ACKNOWLEDGEMENT: booleanFlag(true),

    // Email (Nodemailer / SMTP)
    SMTP_HOST: optionalString(),
    SMTP_PORT: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(65535).default(465)),
    SMTP_SECURE: booleanFlag(true),
    SMTP_USER: optionalString(),
    SMTP_PASSWORD: optionalString(),
    SMTP_FROM: optionalString(),
    ENQUIRY_NOTIFICATION_EMAIL: optionalString(),

    // Zoho CRM
    ZOHO_ACCOUNTS_URL: z.preprocess(emptyToUndefined, z.url({ protocol: /^https$/ }).default('https://accounts.zoho.in')),
    ZOHO_API_DOMAIN: z.preprocess(emptyToUndefined, z.url({ protocol: /^https$/ }).default('https://www.zohoapis.in')),
    ZOHO_CLIENT_ID: optionalString(),
    ZOHO_CLIENT_SECRET: optionalString(),
    ZOHO_REFRESH_TOKEN: optionalString(),
    ZOHO_LEADS_MODULE: z.preprocess(emptyToUndefined, z.string().default('Leads')),
    ZOHO_LEAD_SOURCE: z.preprocess(emptyToUndefined, z.string().default('Website')),

    // Spam protection / rate limiting
    TURNSTILE_SECRET_KEY: optionalString(),
    UPSTASH_REDIS_REST_URL: optionalUrl(),
    UPSTASH_REDIS_REST_TOKEN: optionalString(),

    // Search Console
    GOOGLE_SITE_VERIFICATION: optionalString(),
})

export type ServerEnv = z.output<typeof serverEnvSchema>

export function parseServerEnv(raw: Record<string, unknown>): ServerEnv {
  return parseEnv(serverEnvSchema, raw, 'server')
}

export const serverEnv: ServerEnv = parseServerEnv(process.env)
