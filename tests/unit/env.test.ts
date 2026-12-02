import { describe, expect, it } from 'vitest'

import { findProductionEnvProblems } from '@/lib/env/production'
import { parsePublicEnv } from '@/lib/env/public'
import { parseServerEnv } from '@/lib/env/server'

describe('public env', () => {
  it('treats empty placeholder values as unset and applies defaults', () => {
    const env = parsePublicEnv({
      NEXT_PUBLIC_SITE_URL: '',
      NEXT_PUBLIC_SITE_INDEXABLE: '',
      NEXT_PUBLIC_SANITY_PROJECT_ID: '   ',
      NEXT_PUBLIC_SANITY_DATASET: '',
      NEXT_PUBLIC_GTM_ID: '',
    })
    expect(env.NEXT_PUBLIC_SITE_URL).toBeUndefined()
    expect(env.NEXT_PUBLIC_SITE_INDEXABLE).toBe(false)
    expect(env.NEXT_PUBLIC_SANITY_PROJECT_ID).toBeUndefined()
    expect(env.NEXT_PUBLIC_SANITY_DATASET).toBe('production')
    expect(env.NEXT_PUBLIC_SANITY_API_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(env.NEXT_PUBLIC_GTM_ID).toBeUndefined()
  })

  it('parses real values', () => {
    const env = parsePublicEnv({
      NEXT_PUBLIC_SITE_URL: 'https://www.example.com',
      NEXT_PUBLIC_SITE_INDEXABLE: 'true',
      NEXT_PUBLIC_SANITY_PROJECT_ID: 'abc123xy',
      NEXT_PUBLIC_GTM_ID: 'GTM-AB12CD3',
    })
    expect(env.NEXT_PUBLIC_SITE_INDEXABLE).toBe(true)
    expect(env.NEXT_PUBLIC_SANITY_PROJECT_ID).toBe('abc123xy')
  })

  it('names invalid variables without echoing their values', () => {
    const secretLooking = 'not a url but maybe secret-123'
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: secretLooking })).toThrowError(/NEXT_PUBLIC_SITE_URL/)
    try {
      parsePublicEnv({ NEXT_PUBLIC_SITE_URL: secretLooking })
    } catch (error) {
      expect(String(error)).not.toContain(secretLooking)
    }
  })

  it('rejects malformed GTM ids and Sanity project ids', () => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_GTM_ID: 'UA-1234' })).toThrowError(/NEXT_PUBLIC_GTM_ID/)
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SANITY_PROJECT_ID: 'Bad_ID!' })).toThrowError(
      /NEXT_PUBLIC_SANITY_PROJECT_ID/,
    )
  })
})

describe('server env', () => {
  it('defaults to safe local settings', () => {
    const env = parseServerEnv({})
    expect(env.ENQUIRY_DELIVERY_MODE).toBe('log')
    expect(env.ENQUIRY_SEND_ACKNOWLEDGEMENT).toBe(true)
    expect(env.SMTP_PORT).toBe(465)
    expect(env.SMTP_SECURE).toBe(true)
    expect(env.ZOHO_ACCOUNTS_URL).toBe('https://accounts.zoho.in')
    expect(env.ZOHO_API_DOMAIN).toBe('https://www.zohoapis.in')
    expect(env.ZOHO_LEADS_MODULE).toBe('Leads')
  })

  it('coerces numbers and booleans from strings', () => {
    const env = parseServerEnv({ SMTP_PORT: '587', SMTP_SECURE: 'false', ENQUIRY_SEND_ACKNOWLEDGEMENT: '0' })
    expect(env.SMTP_PORT).toBe(587)
    expect(env.SMTP_SECURE).toBe(false)
    expect(env.ENQUIRY_SEND_ACKNOWLEDGEMENT).toBe(false)
  })

  it('requires a revalidate secret of at least 16 characters', () => {
    expect(() => parseServerEnv({ SANITY_REVALIDATE_SECRET: 'short' })).toThrowError(/SANITY_REVALIDATE_SECRET/)
    expect(parseServerEnv({ SANITY_REVALIDATE_SECRET: 'a-long-enough-secret' }).SANITY_REVALIDATE_SECRET).toBe(
      'a-long-enough-secret',
    )
  })

  it('does not crash the site when production integrations are missing', () => {
    expect(() => parseServerEnv({ VERCEL_ENV: 'production' })).not.toThrow()
  })
})

describe('production build requirements', () => {
  it('blocks a production build without site URL or Sanity project', () => {
    const problems = findProductionEnvProblems({
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: '',
      NEXT_PUBLIC_SANITY_PROJECT_ID: undefined,
    })
    expect(problems).toHaveLength(2)
  })

  it('never blocks preview or local builds', () => {
    expect(
      findProductionEnvProblems({
        VERCEL_ENV: 'preview',
        NEXT_PUBLIC_SITE_URL: undefined,
        NEXT_PUBLIC_SANITY_PROJECT_ID: undefined,
      }),
    ).toEqual([])
    expect(
      findProductionEnvProblems({
        VERCEL_ENV: undefined,
        NEXT_PUBLIC_SITE_URL: undefined,
        NEXT_PUBLIC_SANITY_PROJECT_ID: undefined,
      }),
    ).toEqual([])
  })
})
