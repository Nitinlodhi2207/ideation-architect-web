import type { Metadata } from 'next'

import { ArticleCard } from '@/components/cards/ArticleCard'
import { PageHeader } from '@/components/sections/PageHeader'
import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { Container } from '@/components/ui/Container'
import { FilterableGrid, type FilterableItem } from '@/components/ui/FilterableGrid'
import { formatDate, toImage } from '@/lib/content/mappers'
import { basicMetadata } from '@/lib/content/metadata'
import { getArticles, getIndexPage } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getIndexPage('index-blog')
  return basicMetadata(page?.seo, page?.title ?? 'Articles', page?.intro)
}

export default async function BlogPage() {
  const [page, articles, site] = await Promise.all([getIndexPage('index-blog'), getArticles(), getSiteLayout()])

  const items = articles.flatMap((article): FilterableItem[] => {
    if (!article.title || !article.slug) return []
    return [
      {
        key: article.slug,
        category: article.category,
        node: (
          <ArticleCard
            headingLevel={2}
            title={article.title}
            href={`/blog/${article.slug}`}
            excerpt={article.excerpt}
            category={article.category}
            date={formatDate(article.publishedAt)}
            dateTime={article.publishedAt}
            image={toImage(article.image)}
          />
        ),
      },
    ]
  })

  return (
    <>
      <PageHeader
        eyebrow={page?.eyebrow}
        title={page?.title ?? 'Articles'}
        intro={page?.intro}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Articles', href: '/blog' },
        ]}
      />
      <Container className="pt-14 pb-section">
        {items.length ? (
          <FilterableGrid items={items} label="Filter articles by topic" noun={['article', 'articles']} />
        ) : (
          <p className="text-muted">Articles will be published here soon.</p>
        )}
      </Container>
      <SectionRenderer sections={page?.sections ?? []} contact={site.contact} />
    </>
  )
}
