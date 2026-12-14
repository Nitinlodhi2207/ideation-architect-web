import { Fragment, type ReactNode } from 'react'

import { RichText } from '@/components/portable-text/RichText'
import { Container } from '@/components/ui/Container'
import { Section, type SectionTone } from '@/components/ui/Section'
import { toImage, toLink } from '@/lib/content/mappers'
import type { SectionResult } from '@/lib/content/types'
import type { ContactInfo } from '@/types/site'

import { ArticlesListSection, ProjectsShowcaseSection, ServicesGridSection } from './CardGrids'
import { CtaBand } from './CtaBand'
import { FaqSection } from './FaqSection'
import { FeatureList } from './FeatureList'
import { Pillars } from './Pillars'
import { Hero } from './Hero'
import { ImageText } from './ImageText'
import { ProcessSteps } from './ProcessSteps'
import { Statement } from './Statement'

/**
 * Renders a page-builder `sections[]` array (ARCHITECTURE §6.3). Adding a
 * section type = a schema file + a renderer + a case here.
 *
 * Backgrounds alternate canvas/sand after the hero, so editors can reorder
 * sections freely and the page keeps its rhythm. Two sections own a fixed,
 * stronger tone: services (dark umber) and the closing call to action (terracotta). Unknown or incomplete
 * sections render nothing rather than breaking the page.
 */
interface SectionRendererProps {
  sections: SectionResult[]
  contact: ContactInfo
  /** Tone of the first band; pick the one that contrasts with what precedes it. */
  firstTone?: 'canvas' | 'sand'
  /** Hide lengthy intro/description lines and turn tall sections into horizontal swipe rows on mobile. */
  compactMobile?: boolean
}

export function SectionRenderer({ sections, contact, firstTone = 'sand', compactMobile = false }: SectionRendererProps) {
  let bandIndex = firstTone === 'sand' ? 0 : 1
  const nextTone = (): SectionTone => (bandIndex++ % 2 === 0 ? 'sand' : 'canvas')

  return (
    <>
      {sections.map((section) => {
        const node = renderSection(section, contact, nextTone, compactMobile)
        return node ? <Fragment key={section._key}>{node}</Fragment> : null
      })}
    </>
  )
}

function renderSection(section: SectionResult, contact: ContactInfo, nextTone: () => SectionTone, compactMobile: boolean): ReactNode {
  switch (section._type) {
    case 'hero':
      if (!section.heading) return null
      return (
        <Hero
          eyebrow={section.eyebrow ?? undefined}
          heading={section.heading}
          emphasis={section.emphasis ?? undefined}
          intro={section.intro ?? undefined}
          primaryCta={toLink(section.primaryCta) ?? undefined}
          secondaryCta={toLink(section.secondaryCta) ?? undefined}
          highlights={section.highlights ?? undefined}
          image={toImage(section.image)}
        />
      )

    case 'imageText':
      if (!section.title) return null
      return (
        <ImageText
          tone={nextTone()}
          eyebrow={section.eyebrow}
          title={section.title}
          body={section.body}
          image={toImage(section.image)}
          imagePosition={section.imagePosition ?? 'left'}
          cta={toLink(section.cta)}
        />
      )

    case 'statement':
      if (!section.text) return null
      return (
        <Statement
          tone={nextTone()}
          eyebrow={section.eyebrow}
          text={section.text}
          emphasis={section.emphasis}
          link={toLink(section.link)}
        />
      )

    case 'richText':
      if (!section.body?.length) return null
      return (
        <Section tone={nextTone()}>
          <Container>
            <RichText value={section.body} className="max-w-measure" />
          </Container>
        </Section>
      )

    case 'pillars': {
      const items = (section.items ?? []).flatMap((item) =>
        item.title ? [{ key: item._key, title: item.title, text: item.text, icon: item.icon }] : [],
      )
      if (!section.title || !items.length) return null
      return <Pillars tone={nextTone()} eyebrow={section.eyebrow} title={section.title} items={items} compactMobile={compactMobile} />
    }

    case 'featureList': {
      const items = (section.items ?? []).flatMap((item) => (item.title ? [{ key: item._key, title: item.title, text: item.text }] : []))
      if (!section.title || !items.length) return null
      return <FeatureList tone={nextTone()} eyebrow={section.eyebrow} title={section.title} intro={section.intro} items={items} />
    }

    case 'servicesGrid':
      if (!section.title || !section.services?.length) return null
      return (
        <ServicesGridSection
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          link={toLink(section.link)}
          services={section.services}
          compactMobile={compactMobile}
        />
      )

    case 'projectsShowcase':
      if (!section.title || !section.projects?.length) return null
      return (
        <ProjectsShowcaseSection
          showReels
          tone={nextTone()}
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          link={toLink(section.link)}
          projects={section.projects}
          compactMobile={compactMobile}
        />
      )

    case 'processSteps': {
      const steps = (section.steps ?? []).flatMap((step) => (step.title ? [{ key: step._key, title: step.title, text: step.text }] : []))
      if (!section.title || !steps.length) return null
      return <ProcessSteps tone={nextTone()} eyebrow={section.eyebrow} title={section.title} intro={section.intro} steps={steps} compactMobile={compactMobile} />
    }

    case 'faqBlock': {
      const items = (section.faqs ?? []).flatMap((faq) =>
        faq.question && faq.answer ? [{ key: faq._key, question: faq.question, answer: faq.answer }] : [],
      )
      if (!section.title || !items.length) return null
      return <FaqSection tone={nextTone()} eyebrow={section.eyebrow} title={section.title} intro={section.intro} items={items} compactMobile={compactMobile} />
    }

    case 'articlesList':
      if (!section.title || !section.articles?.length) return null
      return (
        <ArticlesListSection
          tone={nextTone()}
          eyebrow={section.eyebrow}
          title={section.title}
          link={toLink(section.link)}
          articles={section.articles}
          compactMobile={compactMobile}
        />
      )

    case 'ctaBanner': {
      const primaryCta = toLink(section.primaryCta)
      if (!section.title || !primaryCta) return null
      return (
        <CtaBand
          eyebrow={section.eyebrow}
          title={section.title}
          text={section.text}
          primaryCta={primaryCta}
          contact={contact}
          showWhatsApp={section.showWhatsApp ?? true}
          showPhone={section.showPhone ?? true}
          compactMobile={compactMobile}
        />
      )
    }

    default:
      return null
  }
}
