import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ProjectsShowcaseSection } from '@/components/sections/CardGrids'
import { CtaBand } from '@/components/sections/CtaBand'
import { FaqSection } from '@/components/sections/FaqSection'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { OtherServices } from '@/components/service/OtherServices'
import { ServiceHero } from '@/components/service/ServiceHero'
import { ServiceIncluded } from '@/components/service/ServiceIncluded'
import { ServiceOverview } from '@/components/service/ServiceOverview'
import { toImage } from '@/lib/content/mappers'
import { getService, getServiceSlugs, toStaticParams } from '@/lib/content/pages'
import { getSiteLayout } from '@/lib/content/site-settings'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return toStaticParams(await getServiceSlugs())
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = await getService((await params).slug)
  if (!service) return {}
  // Canonical, Open Graph and Service schema are added by the central builder in Phase 7.
  return {
    title: service.seo?.title ?? service.title ?? undefined,
    description: service.seo?.description ?? service.shortDescription ?? undefined,
  }
}

/** Reusable service template (docs/UX_PLAN.md §5): every service uses this one page. */
export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const [service, site] = await Promise.all([getService(slug), getSiteLayout()])
  if (!service?.title || !service.slug) notFound()

  const title = service.title
  const enquiryHref = `/contact?service=${service.slug}`
  const whatsAppMessage = `Hello, I'm interested in ${title}.`

  const atAGlance = [
    { label: 'Ideal for', value: service.atAGlance?.idealFor },
    { label: 'You receive', value: service.atAGlance?.youReceive },
    { label: 'When to start', value: service.atAGlance?.whenToStart },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value))

  const benefits = (service.benefits ?? []).flatMap((b) => (b.title ? [{ key: b._key, title: b.title, text: b.text }] : []))
  const steps = (service.process ?? []).flatMap((s) => (s.title ? [{ key: s._key, title: s.title, text: s.text }] : []))
  const faqs = (service.faqs ?? []).flatMap((f) =>
    f.question && f.answer ? [{ key: f._key, question: f.question, answer: f.answer }] : [],
  )
  const otherServices = service.otherServices.flatMap((s) =>
    s.title && s.slug ? [{ title: s.title, slug: s.slug, shortDescription: s.shortDescription }] : [],
  )

  return (
    <>
      <ServiceHero
        title={title}
        summary={service.shortDescription}
        image={toImage(service.image)}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: title, href: `/services/${service.slug}` },
        ]}
        enquiryHref={enquiryHref}
        contact={site.contact}
        whatsAppMessage={whatsAppMessage}
      />
      <ServiceOverview
        heading={service.overviewHeading ?? 'About this service'}
        body={service.overview}
        atAGlance={atAGlance}
        enquiryHref={enquiryHref}
      />
      <ServiceIncluded tone="sand" deliverables={service.deliverables ?? []} benefits={benefits} />
      <ProcessSteps tone="canvas" eyebrow="Process" title="How it works" steps={steps} />
      <ProjectsShowcaseSection
        tone="sand"
        eyebrow="Projects"
        title="Related projects"
        link={{ label: 'All projects', href: '/projects' }}
        projects={service.relatedProjects}
      />
      <FaqSection tone="canvas" eyebrow="Questions" title="Common questions" items={faqs} />
      <OtherServices tone="sand" services={otherServices} />
      <CtaBand
        eyebrow="Start your project"
        title="Have a plot in mind? Let's talk."
        text="Tell us a little about your project and we'll suggest the right next step."
        primaryCta={{ label: 'Enquire about this service', href: enquiryHref }}
        contact={site.contact}
        whatsAppMessage={whatsAppMessage}
      />
    </>
  )
}
