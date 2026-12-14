import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { getHomePage } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePage()
  // Full metadata (canonical, Open Graph, schema) is added by the central builder in Phase 7.
  return {
    title: home?.seo?.title ? { absolute: home.seo.title } : undefined,
    description: home?.seo?.description ?? undefined,
  }
}

/** Homepage: entirely built from the CMS `home` document's sections (docs/UX_PLAN.md §5). */
export default async function HomePage() {
  const [home, site] = await Promise.all([getHomePage(), getSiteLayout()])
  if (!home?.sections?.length) notFound()

  return <SectionRenderer sections={home.sections} contact={site.contact} compactMobile />
}
