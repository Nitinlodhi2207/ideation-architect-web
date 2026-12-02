import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/sections/PageHeader'
import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { basicMetadata } from '@/lib/content/metadata'
import { getPage, getPageSlugs, toStaticParams } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return toStaticParams(await getPageSlugs())
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = await getPage((await params).slug)
  return page ? basicMetadata(page.seo, page.title, page.intro) : { title: 'Page not found' }
}

/** Any standalone CMS page: About, Privacy policy and future pages, built from sections. */
export default async function CmsPage({ params }: PageProps) {
  const { slug } = await params
  const [page, site] = await Promise.all([getPage(slug), getSiteLayout()])
  if (!page?.title || !page.slug) notFound()

  return (
    <>
      <div className="pb-section-sm">
        <PageHeader
          eyebrow={page.eyebrow}
          title={page.title}
          intro={page.intro}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: page.shortTitle ?? page.title, href: `/${page.slug}` },
          ]}
        />
      </div>
      <SectionRenderer sections={page.sections ?? []} contact={site.contact} />
    </>
  )
}
