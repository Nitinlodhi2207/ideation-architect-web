import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Gallery, type GalleryItem } from '@/components/media/Gallery'
import { SiteImage } from '@/components/media/SiteImage'
import { VideoCard } from '@/components/media/VideoCard'
import { RichText } from '@/components/portable-text/RichText'
import { ProjectsShowcaseSection } from '@/components/sections/CardGrids'
import { CtaBand } from '@/components/sections/CtaBand'
import { PageHeader } from '@/components/sections/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Heading } from '@/components/ui/Typography'
import { isDemoDocument, parseVideo, projectStatusLabel } from '@/lib/content/derive'
import { toImage } from '@/lib/content/mappers'
import { basicMetadata } from '@/lib/content/metadata'
import { getProject, getProjectSlugs, toStaticParams } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return toStaticParams(await getProjectSlugs())
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject((await params).slug)
  return project ? basicMetadata(project.seo, project.title, project.summary) : {}
}

/** Reusable project template (docs/UX_PLAN.md §5). */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const [project, site] = await Promise.all([getProject(slug), getSiteLayout()])
  if (!project?.title || !project.slug) notFound()

  const title = project.title
  const image = toImage(project.image)
  const isDemo = isDemoDocument(project._id)

  const facts = [
    ['Location', project.location],
    ['Type', project.category],
    ['Floors', project.specs?.floors],
    ['Built-up area', project.specs?.builtUpArea],
    ['Plot area', project.specs?.plotArea],
    ['Facing', project.specs?.facing],
    ['Duration', project.specs?.duration],
    ['Year', project.year?.toString()],
    ['Status', projectStatusLabel(project.status)],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]))

  const gallery = (project.gallery ?? []).flatMap((item): GalleryItem[] =>
    item.url
      ? [{ key: item._key, image: { url: item.url, alt: item.alt ?? '' }, caption: item.caption, isRender: item.isRender ?? false }]
      : [],
  )

  const services = (project.services ?? []).flatMap((s) => (s?.title && s.slug ? [{ title: s.title, slug: s.slug }] : []))
  const videos = (project.videos ?? []).flatMap((video) =>
    video.url && parseVideo(video.url) ? [{ key: video._key, url: video.url, title: video.title ?? `${title}: video` }] : [],
  )

  // Same category first, topped up with others, never repeated.
  const related = [...project.sameCategory, ...project.others]
    .filter((item, index, all) => all.findIndex((other) => other.slug === item.slug) === index)
    .slice(0, 3)

  return (
    <>
      <PageHeader
        eyebrow={project.category ?? 'Project'}
        title={title}
        intro={project.summary}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
          { label: title, href: `/projects/${project.slug}` },
        ]}
      >
        {isDemo ? (
          <Badge tone="accent" className="mt-6">
            Sample project
          </Badge>
        ) : null}
      </PageHeader>

      <Container className="mt-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-stone sm:aspect-[16/9] lg:aspect-[21/9]">
          {image ? <SiteImage image={image} sizes="(min-width: 1424px) 1344px, 100vw" priority /> : null}
        </div>
      </Container>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <RichText value={project.body} className="max-w-measure type-lead" />
          </div>
          <aside aria-labelledby="project-facts" className="lg:col-span-4 lg:col-start-9">
            <h2 id="project-facts" className="type-eyebrow text-muted">
              Project facts
            </h2>
            <dl className="mt-5 border-t border-ink/15">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            {services.length ? (
              <>
                <h2 className="type-eyebrow mt-10 text-muted">Services</h2>
                <ul className="mt-4 space-y-2">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-block py-1 underline decoration-stone underline-offset-[0.3em] hover:decoration-current"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </aside>
        </Container>
      </Section>

      {gallery.length || videos.length ? (
        <Section tone="sand">
          <Container>
            {gallery.length ? (
              <>
                <Heading level={2} className="mb-10">
                  Photographs
                </Heading>
                <Gallery items={gallery} title={title} />
              </>
            ) : null}
            {videos.length ? (
              <div className={gallery.length ? 'mt-section-sm' : undefined}>
                <Heading level={2} className="mb-10">
                  Reels and videos
                </Heading>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                  {videos.map((video) => (
                    <li key={video.key}>
                      <VideoCard url={video.url} title={video.title} poster={image} caption={title} sizes="(min-width: 1024px) 25vw, 50vw" />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      <ProjectsShowcaseSection
        eyebrow="Projects"
        title="More projects"
        link={{ label: 'All projects', href: '/projects' }}
        projects={related}
      />
      <CtaBand
        eyebrow="Start your project"
        title="Planning something similar?"
        text="Tell us about your plot and what you liked about this project."
        primaryCta={{ label: 'Discuss a similar project', href: '/contact' }}
        contact={site.contact}
        whatsAppMessage={`Hello, I saw your project "${title}" and would like to discuss something similar.`}
      />
    </>
  )
}
