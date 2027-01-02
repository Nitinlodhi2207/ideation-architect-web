import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import kvIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache'
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue'

// KV incremental cache + Durable Object queue so time-based ISR
// (CMS content hourly revalidate) keeps working on Workers.
// KV chosen over R2: R2 is not enabled on the account and enabling it
// can require a payment method; KV free tier needs no card.
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: doQueue,
})
