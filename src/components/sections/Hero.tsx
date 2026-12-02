import { SiteImage } from '@/components/media/SiteImage'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Emphasized, Eyebrow, Heading } from '@/components/ui/Typography'
import type { NavLinkItem, SiteImageData } from '@/types/site'

export interface HeroProps {
  eyebrow?: string
  heading: string
  /** Words in the heading shown in terracotta, e.g. "who you are". */
  emphasis?: string
  intro?: string
  primaryCta?: NavLinkItem
  secondaryCta?: NavLinkItem
  image: SiteImageData | null
  /** Short facts under the CTAs, e.g. ["Residential architecture"]. Only verified facts. */
  highlights?: string[]
}

/**
 * Image-led hero in a 16:9 frame.
 * - Desktop (lg+): the whole hero is 16:9, the text sits over the photograph,
 *   and a bottom-weighted shade keeps it at AA contrast.
 * - Phones and tablets: the photograph keeps its 16:9 frame (about 220px tall
 *   on a phone, too short to hold the text), and the text follows on the dark panel.
 * The photograph is the LCP element, so it loads with high priority.
 */
export function Hero({ eyebrow, heading, emphasis, intro, primaryCta, secondaryCta, image, highlights }: HeroProps) {
  return (
    <section
      data-hero
      className="surface-umber bg-umber text-on-umber lg:relative lg:isolate lg:flex lg:aspect-video lg:flex-col lg:justify-end lg:overflow-hidden"
    >
      <div className="relative aspect-video overflow-hidden bg-umber lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        {image ? <SiteImage image={image} sizes="100vw" priority /> : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(42_35_29/0.95)_100%)] lg:bg-[linear-gradient(180deg,rgb(30_26_22/0.2)_0%,rgb(30_26_22/0.45)_45%,rgb(30_26_22/0.92)_100%)]"
        />
      </div>

      <Container className="pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-0 lg:pb-12 xl:pb-16">
        {eyebrow ? <Eyebrow className="text-on-umber">{eyebrow}</Eyebrow> : null}
        <Heading level={1} size="hero" className="mt-5 max-w-[14ch] text-white lg:mt-6">
          <Emphasized text={heading} emphasis={emphasis} />
        </Heading>

        <div className="mt-8 grid gap-6 border-t border-(--rule) pt-6 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-10 lg:pt-8">
          {intro ? <p className="type-lead max-w-[36rem] text-on-umber lg:col-span-5">{intro}</p> : null}
          {highlights?.length ? (
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem] lg:col-span-3 lg:col-start-7 lg:block lg:space-y-2.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent-on-dark" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {primaryCta || secondaryCta ? (
            <div className="grid grid-cols-2 gap-3 lg:col-span-3 lg:col-start-10 lg:grid-cols-1">
              {primaryCta ? (
                <ButtonLink href={primaryCta.href} variant="accent" size="lg" icon="arrow-right" className="col-span-2 lg:col-span-1">
                  {primaryCta.label}
                </ButtonLink>
              ) : null}
              {secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="outline-light" size="lg" className="col-span-2 lg:col-span-1">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
