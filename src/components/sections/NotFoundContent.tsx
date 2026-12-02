import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow, Heading, Lead } from '@/components/ui/Typography'

/** 404 message, shown inside the normal header and footer. */
export function NotFoundContent() {
  return (
    <Container className="grid gap-10 py-section lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Eyebrow>Error 404</Eyebrow>
        <Heading level={1} className="mt-4">
          Page not found
        </Heading>
        <Lead className="mt-5 max-w-[36rem]">
          The page you are looking for does not exist or has moved. These links should get you back on track.
        </Lead>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
      <ul className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:self-end">
        <li>
          <TextLink href="/services">Our services</TextLink>
        </li>
        <li>
          <TextLink href="/projects">Projects</TextLink>
        </li>
        <li>
          <TextLink href="/blog">Articles</TextLink>
        </li>
      </ul>
    </Container>
  )
}
