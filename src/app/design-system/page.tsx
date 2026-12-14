import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { SelectField, TextAreaField, TextField } from '@/components/forms/Fields'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { SkipLink } from '@/components/layout/SkipLink'
import { Hero } from '@/components/sections/Hero'
import { SectionIntro } from '@/components/sections/SectionIntro'
import { Badge } from '@/components/ui/Badge'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading, Lead } from '@/components/ui/Typography'
import { isProductionDeployment } from '@/lib/indexing'
import { demoImages } from '@studio/seed/images'

import {
  sampleContact,
  sampleCta,
  sampleNav,
  sampleProjects,
  sampleServiceOptions,
  sampleServices,
  sampleSocials,
} from './sample-data'

export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false, follow: false },
}

const SWATCHES = [
  { name: 'canvas', hex: '#F5F1EA', role: 'Page background', className: 'bg-canvas' },
  { name: 'paper', hex: '#FDFBF7', role: 'Raised surfaces, fields', className: 'bg-paper' },
  { name: 'sand', hex: '#EBE3D6', role: 'Alternate sections', className: 'bg-sand' },
  { name: 'stone', hex: '#D9CDBB', role: 'Dividers, image placeholder', className: 'bg-stone' },
  { name: 'ink', hex: '#1E1A16', role: 'Text, primary button (15.4:1)', className: 'bg-ink' },
  { name: 'muted', hex: '#5E554B', role: 'Secondary text (6.5:1)', className: 'bg-muted' },
  { name: 'accent', hex: '#9A4A2B', role: 'Terracotta, key CTA (6.2:1 white)', className: 'bg-accent' },
  { name: 'umber', hex: '#2A231D', role: 'Footer surface', className: 'bg-umber' },
] as const

/**
 * Internal design-system preview (Phase 2). Not linked from the site, noindex,
 * and a 404 on the production deployment.
 */
export default function DesignSystemPage() {
  if (isProductionDeployment(process.env.VERCEL_ENV)) notFound()

  return (
    <>
      <SkipLink />
      <div className="bg-ink px-4 py-2 text-center text-xs text-canvas">
        Design system preview · sample content and demo photos only · not part of the public site
      </div>

      <Header
        items={sampleNav}
        services={sampleServices.map(({ title, href }) => ({ label: title, href }))}
        contact={sampleContact}
        cta={sampleCta}
      />

      <main id="main">
        <Hero
          eyebrow="Architecture studio · Bhopal"
          heading="Homes designed around the way you live"
          intro="Architecture, Vastu-compliant planning and interiors for families building in Bhopal, from the first sketch to the final handover."
          primaryCta={sampleCta}
          secondaryCta={{ label: 'View projects', href: '/projects' }}
          image={demoImages.houseTimberFacade}
          highlights={['Residential architecture', 'Vastu-compliant plans', 'Approvals & site supervision']}
        />

        <Section tone="sand" aria-labelledby="services-heading">
          <Container>
            <SectionIntro
              id="services-heading"
              eyebrow="Services"
              title="One studio, from plot to possession"
              intro="Six services that can be taken together or on their own, depending on where your project stands."
              action={{ label: 'All services', href: '/services' }}
            />
            <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {sampleServices.map((service, i) => (
                <li key={service.href}>
                  <ServiceCard index={i + 1} title={service.title} summary={service.summary} href={service.href} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section aria-labelledby="projects-heading">
          <Container>
            <SectionIntro
              id="projects-heading"
              eyebrow="Selected projects"
              title="Recent work"
              intro="Homes and interiors across Bhopal. Each project page shows plans, photographs and the decisions behind them."
              action={{ label: 'All projects', href: '/projects' }}
            />
            <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {sampleProjects.map((project) => (
                <li key={project.href}>
                  <ProjectCard {...project} facts={[...project.facts]} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section tone="sand" spacing="compact" aria-labelledby="tokens-heading">
          <Container>
            <Eyebrow>Foundations</Eyebrow>
            <Heading level={2} id="tokens-heading" className="mt-4">
              Colour
            </Heading>
            <ul className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {SWATCHES.map((swatch) => (
                <li key={swatch.name}>
                  <div className={`${swatch.className} aspect-[4/3] border border-ink/10`} />
                  <p className="mt-3 text-sm font-medium">
                    {swatch.name} <span className="font-normal text-muted">{swatch.hex}</span>
                  </p>
                  <p className="text-sm text-muted">{swatch.role}</p>
                </li>
              ))}
            </ul>

            <Heading level={2} className="mt-section-sm">
              Typography
            </Heading>
            <div className="mt-10 space-y-8 border-t border-ink/15 pt-8">
              <p className="type-display">Display · Fraunces</p>
              <p className="type-h1">Heading 1 · page titles</p>
              <p className="type-h2">Heading 2 · section titles</p>
              <p className="type-h3">Heading 3 · card and sub-section titles</p>
              <p className="type-h4">Heading 4 · small titles</p>
              <Lead className="max-w-measure">
                Lead paragraph · Instrument Sans. Used for introductions under page and section headings.
              </Lead>
              <p className="max-w-measure">
                Body text · Instrument Sans, 16px with a 1.7 line height, set to a comfortable reading width. Secondary
                text uses the muted tone, <span className="text-muted">like this sentence</span>.
              </p>
              <Eyebrow>Eyebrow label · uppercase, tracked</Eyebrow>
            </div>

            <Heading level={2} className="mt-section-sm">
              Actions
            </Heading>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/contact" variant="accent" icon="arrow-right">
                Start your project
              </ButtonLink>
              <ButtonLink href="/projects">View projects</ButtonLink>
              <ButtonLink href="/services" variant="outline">
                Our services
              </ButtonLink>
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <TextLink href="/services">All services</TextLink>
              <Badge>3D render</Badge>
              <Badge tone="accent">New</Badge>
            </div>
          </Container>
        </Section>

        <Section aria-labelledby="form-heading">
          <Container width="narrow">
            <Eyebrow>Forms</Eyebrow>
            <Heading level={2} id="form-heading" className="mt-4">
              Tell us about your plot
            </Heading>
            <Lead className="mt-4">Field states: default, hint, optional, select and error.</Lead>
            <form className="mt-10 grid gap-6 sm:grid-cols-2" action="#" noValidate>
              <TextField id="ds-name" label="Your name" autoComplete="name" />
              <TextField
                id="ds-phone"
                label="Phone number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                hint="We usually call back within one working day."
              />
              <TextField id="ds-email" label="Email" type="email" autoComplete="email" optional />
              <SelectField
                id="ds-service"
                label="Service required"
                options={sampleServiceOptions}
                placeholderOption="Select a service"
                optional
              />
              <div className="sm:col-span-2">
                <TextField
                  id="ds-location"
                  label="Project location"
                  placeholder="e.g. Kolar Road, Bhopal"
                  error="Enter the area or locality of your plot"
                  defaultValue=""
                />
              </div>
              <div className="sm:col-span-2">
                <TextAreaField id="ds-message" label="Plot and project details" optional />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" variant="accent" size="lg" icon="arrow-right">
                  Send enquiry
                </Button>
              </div>
            </form>
          </Container>
        </Section>
      </main>

      <Footer
        blurb="An architecture and interior design studio in Bhopal, designing practical, Vastu-compliant homes for families."
        services={sampleServices.map(({ title, href }) => ({ label: title, href }))}
        studioLinks={[
          { label: 'About', href: '/about' },
          { label: 'Projects', href: '/projects' },
          { label: 'Articles', href: '/blog' },
          { label: 'Contact', href: '/contact' },
        ]}
        legalLinks={[{ label: 'Privacy policy', href: '/privacy-policy' }]}
        contact={sampleContact}
        socials={sampleSocials}
        cta={sampleCta}
      />
      <MobileBottomNav />
    </>
  )
}
