import 'server-only'

import { createClient, type SanityClient } from 'next-sanity'

import { sanityConfig } from './config'

/**
 * Published-content client (Sanity CDN). `null` in local demo mode.
 * Draft reads use `withConfig({ token, perspective: 'drafts' })` in fetch.ts;
 * the token never leaves the server.
 */
export const sanityClient: SanityClient | null = sanityConfig.projectId
  ? createClient({
      projectId: sanityConfig.projectId,
      dataset: sanityConfig.dataset,
      apiVersion: sanityConfig.apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null
