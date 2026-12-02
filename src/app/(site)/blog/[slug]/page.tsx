import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SiteImage } from '@/components/media/SiteImage'
import { RichText } from '@/components/portable-text/RichText'
import { ArticlesListSection, ProjectsShowcaseSection } from '@/components/sections/CardGrids'
import { CtaBand } from '@/components/sections/CtaBand'
import { FaqList } from '@/components/sections/FaqSection'
import { PageHeader } from '@/components/sections/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { TextLink } from '@/components/ui/TextLink'
import { isDemoDocument, readingMinutes } from '@/lib/content/derive'
import { formatDate, toImage } from '@/lib/content/mappers'
import { basicMetadata } from '@/lib/content/metadata'
import { getArticle, getArticleSlugs, toStaticParams } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return toStaticParams(await getArticleSlugs())
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle((await params).slug)
  return article ? basicMetadata(article.seo, article.title, article.excerpt) : {}
}

/** Reusable article template (docs/UX_PLAN.md §5). */
export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const [article, site] = await Promise.all([getArticle(slug), getSiteLayout()])
  if (!article?.title || !article.slug) notFound()

  const image = toImage(article.image)
  const published = formatDate(article.publishedAt)
  const updated = formatDate(article.updatedAt)
  const faqs = (article.faqs ?? []).flatMap((f) =>
    f.question && f.answer ? [{ key: f._key, question: f.question, answer: f.answer }] : [],
  )
  const services = (article.relatedServices ?? []).flatMap((s) => (s?.title && s.slug ? [{ ...s, title: s.title, slug: s.slug }] : []))
  const projects = (article.relatedProjects ?? []).filter((p) => p !== null)

  return (
    <>
      <article>
        <PageHeader
          eyebrow={article.category ?? 'Articles'}
          title={article.title}
          intro={article.excerpt}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Articles', href: '/blog' },
            { label: article.title, href: `/blog/${article.slug}` },
          ]}
        >
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {article.author?.name ? <span>By {article.author.name}</span> : null}
            {published ? <time dateTime={article.publishedAt ?? undefined}>{published}</time> : null}
            {updated && updated !== published ? (
              <span>
                Updated <time dateTime={article.updatedAt ?? undefined}>{updated}</time>
              </span>
            ) : null}
            <span>{readingMinutes(article.body)} min read</span>
          </p>
          {isDemoDocument(article._id) ? (
            <Badge tone="accent" className="mt-6">
              Sample article
            </Badge>
          ) : null}
        </PageHeader>

        {/* Phones: 4:5 photograph, then the text. Desktop: photograph heads the side column. */}
        <Container className="grid gap-12 pt-10 pb-section lg:grid-cols-12 lg:gap-10 lg:pt-14">
          <div data-article-image className="relative aspect-[4/5] overflow-hidden bg-stone lg:col-span-4 lg:col-start-9 lg:row-start-1">
            {image ? <SiteImage image={image} sizes="(min-width: 1024px) 30vw, 100vw" priority /> : null}
          </div>
          <div className="lg:col-span-7 lg:row-span-2 lg:row-start-1">
            <RichText value={article.body} className="max-w-measure text-[1.0625rem]" />
            {faqs.length ? (
              <section aria-labelledby="article-faqs" className="mt-16">
                <h2 id="article-faqs" className="type-h3 mb-6">
                  Common questions
                </h2>
                <FaqList items={faqs} />
              </section>
            ) : null}
          </div>
          {services.length ? (
            <aside aria-labelledby="related-service" className="lg:col-span-4 lg:col-start-9 lg:row-start-2">
              <div className="border border-ink/15 bg-paper p-6 sm:p-8 ">
                <h2 id="related-service" className="type-eyebrow text-muted">
                  How we can help
                </h2>
                <ul className="mt-5 space-y-6">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <TextLink href={`/services/${service.slug}`} className="type-h4">
                        {service.title}
                      </TextLink>
                      <p className="mt-3 text-muted">{service.shortDescription}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          ) : null}
        </Container>
      </article>

      <ProjectsShowcaseSection eyebrow="Projects" title="Related projects" projects={projects} tone="sand" />
      <ArticlesListSection
        tone={projects.length ? 'canvas' : 'sand'}
        eyebrow="Articles"
        title="Keep reading"
        link={{ label: 'All articles', href: '/blog' }}
        articles={article.moreArticles}
      />
      <CtaBand
        eyebrow="Start your project"
        title="Have a question about your plot?"
        text="Send us the details and we'll help you work out the next step."
        primaryCta={{ label: 'Send an enquiry', href: '/contact' }}
        contact={site.contact}
      />
    </>
  )
}
