import type { PortableTextBlock } from 'next-sanity'

import { SiteImage } from '@/components/media/SiteImage'
import { RichText } from '@/components/portable-text/RichText'
import { Container } from '@/components/ui/Container'
import { Section, type SectionTone } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading } from '@/components/ui/Typography'
import { cn } from '@/lib/cn'
import type { NavLinkItem, SiteImageData } from '@/types/site'

interface ImageTextProps {
  eyebrow?: string | null
  title: string
  body?: PortableTextBlock[] | null
  image: SiteImageData | null
  imagePosition?: 'left' | 'right'
  cta?: NavLinkItem | null
  tone?: SectionTone
}

/** Image beside text. Without an image, the heading and text sit side by side instead of leaving a gap. */
export function ImageText({ eyebrow, title, body, image, imagePosition = 'left', cta, tone }: ImageTextProps) {
  const heading = (
    <>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading level={2} className="mt-4">
        {title}
      </Heading>
    </>
  )
  const text = (
    <>
      <RichText value={body} className="type-lead" />
      {cta ? (
        <TextLink href={cta.href} className="mt-8">
          {cta.label}
        </TextLink>
      ) : null}
    </>
  )

  if (!image) {
    return (
      <Section tone={tone}>
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">{heading}</div>
          <div className="lg:col-span-6 lg:col-start-7">{text}</div>
        </Container>
      </Section>
    )
  }

  const imageFirst = imagePosition === 'left'
  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div
          className={cn(
            'relative aspect-[4/3] overflow-hidden bg-stone sm:aspect-[3/2] lg:col-span-6 lg:row-start-1 lg:aspect-[5/4]',
            imageFirst ? 'lg:col-start-1' : 'lg:col-start-7',
          )}
        >
          <SiteImage image={image} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className={cn('lg:col-span-5 lg:row-start-1', imageFirst ? 'lg:col-start-8' : 'lg:col-start-1')}>
          {heading}
          <div className="mt-6">{text}</div>
        </div>
      </Container>
    </Section>
  )
}
