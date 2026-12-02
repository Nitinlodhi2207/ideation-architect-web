import type { Metadata } from 'next'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { PageHeader } from '@/components/sections/PageHeader'
import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { Container } from '@/components/ui/Container'
import { FilterableGrid, type FilterableItem } from '@/components/ui/FilterableGrid'
import { toImage } from '@/lib/content/mappers'
import { basicMetadata } from '@/lib/content/metadata'
import { getIndexPage, getProjects } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getIndexPage('index-projects')
  return basicMetadata(page?.seo, page?.title ?? 'Projects', page?.intro)
}

export default async function ProjectsPage() {
  const [page, projects, site] = await Promise.all([getIndexPage('index-projects'), getProjects(), getSiteLayout()])

  const items = projects.flatMap((project): FilterableItem[] => {
    if (!project.title || !project.slug) return []
    return [
      {
        key: project.slug,
        category: project.category,
        node: (
          <ProjectCard
            headingLevel={2}
            aspect="landscape"
            sizes="(min-width: 640px) 50vw, 100vw"
            title={project.title}
            href={`/projects/${project.slug}`}
            image={toImage(project.image)}
            category={project.category ?? undefined}
            location={project.location ?? undefined}
            facts={[project.floors, project.builtUpArea].filter((fact): fact is string => Boolean(fact))}
          />
        ),
      },
    ]
  })

  return (
    <>
      <PageHeader
        eyebrow={page?.eyebrow}
        title={page?.title ?? 'Projects'}
        intro={page?.intro}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
        ]}
      />
      <Container className="pt-14 pb-section">
        {items.length ? (
          <FilterableGrid items={items} label="Filter projects by type" noun={['project', 'projects']} columns={2} />
        ) : (
          <p className="text-muted">Projects will be published here soon.</p>
        )}
      </Container>
      <SectionRenderer sections={page?.sections ?? []} contact={site.contact} />
    </>
  )
}
