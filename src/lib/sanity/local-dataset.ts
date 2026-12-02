import 'server-only'

import { evaluate, parse } from 'groq-js'

import { demoDocuments } from '@studio/seed/demo-content'

/**
 * Local demo mode (ARCHITECTURE §7.3, DECISIONS D-011): runs the same GROQ
 * queries the site sends to Sanity, in memory, against the bundled demo dataset.
 * Used only when no Sanity project is configured and never in production
 * (enforced in fetch.ts).
 */
export async function queryLocalDataset<T>(
  query: string,
  params: Record<string, unknown> = {},
  dataset: readonly unknown[] = demoDocuments,
): Promise<T> {
  const tree = parse(query, { params })
  const value = await evaluate(tree, { dataset, params })
  return (await value.get()) as T
}
