'use client'

import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Heading } from '@/components/ui/Typography'

/** Route-level error boundary for the public site (renders inside the site layout's <main>). */
export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container width="narrow" className="py-section">
      <Heading level={1} size="h2">
        Something went wrong
      </Heading>
      <p className="mt-4 text-muted">Please try again. If the problem continues, contact us by phone or WhatsApp.</p>
      <Button variant="primary" onClick={reset} className="mt-8">
        Try again
      </Button>
    </Container>
  )
}
