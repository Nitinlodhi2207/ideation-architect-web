import { ArticleCard } from '@/components/cards/ArticleCard'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { ServiceTile } from '@/components/cards/ServiceTile'
import { VideoCard } from '@/components/media/VideoCard'
import { Container } from '@/components/ui/Container'
import { Section, type SectionTone } from '@/components/ui/Section'
import { cn } from '@/lib/cn'
import { formatDate, toImage } from '@/lib/content/mappers'
import type { ArticleCardResult, ProjectCardResult, ServiceCardResult } from '@/lib/content/types'
import type { NavLinkItem } from '@/types/site'

import { SectionIntro } from './SectionIntro'

interface GridIntro {
  eyebrow?: string | null
  title: string
  intro?: string | null
  link?: NavLinkItem | null
  tone?: SectionTone
  compactMobile?: boolean
}

/** Services as framed image tiles on the dark umber band. Renders nothing if no services are published. */
export function ServicesGridSection({
  eyebrow,
  title,
  intro,
  link,
  tone = 'umber',
  compactMobile = false,
  services,
}: GridIntro & { services: ServiceCardResult[] }) {
  const items = services.filter((s): s is ServiceCardResult & { title: string; slug: string } => Boolean(s.title && s.slug))
  if (!items.length) return null
  return (
    <Section tone={tone}>
      <Container>
        <SectionIntro
          eyebrow={eyebrow ?? undefined}
          title={title}
          intro={intro ?? undefined}
          action={link ?? undefined}
          compactMobile={compactMobile}
        />
        {/* Phones: swipe sideways (the next tile peeks in). Tablet and desktop: grid. */}
        <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:mt-14 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {items.map((service, index) => (
            <li key={service.slug} className={cn('shrink-0 snap-start sm:w-auto', compactMobile ? 'w-[72%]' : 'w-[84%]')}>
              <ServiceTile
                index={index + 1}
                title={service.title}
                summary={service.shortDescription ?? ''}
                href={`/services/${service.slug}`}
                image={toImage(service.image)}
                compactMobile={compactMobile}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

/** Project cards (featured, selected, or related to a service). */
export function ProjectsShowcaseSection({
  eyebrow,
  title,
  intro,
  link,
  tone,
  compactMobile = false,
  projects,
  showReels = false,
}: GridIntro & { projects: ProjectCardResult[]; /** Show the projects' reels and videos below the grid. */ showReels?: boolean }) {
  const items = projects.filter((p): p is ProjectCardResult & { title: string; slug: string } => Boolean(p.title && p.slug))
  if (!items.length) return null
  const featured = items.length >= 3
  const reels = !showReels ? [] : items.flatMap((project) =>
    (project.videos ?? []).flatMap((video) => (video.url ? [{ key: `${project.slug}-${video._key}`, url: video.url, title: video.title ?? project.title, project }] : [])),
  )
  return (
    <Section tone={tone}>
      <Container>
        <SectionIntro
          eyebrow={eyebrow ?? undefined}
          title={title}
          intro={intro ?? undefined}
          action={link ?? undefined}
          compactMobile={compactMobile}
        />
        {/* Phones/tablets: horizontal swipe strip on compact homepage; desktop: featured asymmetric grid. */}
        <ul
          className={cn(
            compactMobile
              ? '-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:mt-14 lg:grid lg:gap-x-8 lg:gap-y-14 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden'
              : 'mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2',
            featured ? 'lg:grid-cols-12' : 'lg:grid-cols-3',
          )}
        >
          {items.map((project, index) => (
            <li
              key={project.slug}
              className={cn(
                compactMobile && 'w-[74%] shrink-0 snap-start sm:w-[46%] lg:w-auto',
                featured && (index === 0 ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'),
              )}
            >
              <ProjectCard
                aspect={featured ? (index === 0 ? 'portrait' : 'landscape') : 'portrait'}
                sizes={featured ? (index === 0 ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw') : undefined}
                title={project.title}
                href={`/projects/${project.slug}`}
                image={toImage(project.image)}
                category={project.category ?? undefined}
                location={project.location ?? undefined}
                facts={[project.floors, project.builtUpArea].filter((fact): fact is string => Boolean(fact))}
                compactMobile={compactMobile}
              />
            </li>
          ))}
        </ul>

        {reels.length ? (
          <div className="mt-8 lg:mt-section-sm">
            <div className="flex items-end justify-between gap-6">
              <h3 className="type-h3">Reels and videos</h3>
              <p className="hidden text-sm text-(--muted-fg) sm:block">From our projects on Instagram and YouTube</p>
            </div>
            {/* Phones: swipe sideways. Desktop: a row of reels. */}
            <ul className="-mx-4 mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:mt-6 sm:scroll-px-6 sm:gap-4 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
              {reels.map((reel) => (
                <li key={reel.key} className="w-[54%] shrink-0 snap-start sm:w-[38%] lg:w-auto">
                  <VideoCard url={reel.url} title={reel.title} caption={reel.project.title} poster={toImage(reel.project.image)} />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </Section>
  )
}

/** Latest or selected articles. */
export function ArticlesListSection({
  eyebrow,
  title,
  link,
  tone,
  compactMobile = false,
  articles,
}: Omit<GridIntro, 'intro'> & { articles: ArticleCardResult[] }) {
  const items = articles.filter((a): a is ArticleCardResult & { title: string; slug: string } => Boolean(a.title && a.slug))
  if (!items.length) return null
  return (
    <Section tone={tone}>
      <Container>
        <SectionIntro eyebrow={eyebrow ?? undefined} title={title} action={link ?? undefined} compactMobile={compactMobile} />
        {/* Phones: swipe sideways. Tablet and desktop: grid. Images keep 4:5 everywhere. */}
        <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {items.map((article) => (
            <li key={article.slug} className={cn('shrink-0 snap-start sm:w-auto', compactMobile ? 'w-[60%]' : 'w-[78%]')}>
              <ArticleCard
                title={article.title}
                href={`/blog/${article.slug}`}
                excerpt={article.excerpt}
                category={article.category}
                date={formatDate(article.publishedAt)}
                dateTime={article.publishedAt}
                image={toImage(article.image)}
                compactMobile={compactMobile}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
