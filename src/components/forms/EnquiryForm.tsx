'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { type FormEvent, Suspense, useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

import { SelectField, type SelectOption, TextAreaField, TextField } from './Fields'

type EnquiryType = 'project' | 'general'

interface EnquiryFormProps {
  services: SelectOption[]
}

const TYPES: Array<{ value: EnquiryType; label: string }> = [
  { value: 'project', label: 'A new project' },
  { value: 'general', label: 'A general question' },
]

/**
 * Enquiry form, LAYOUT ONLY until Phase 6 connects email and Zoho CRM. It
 * validates in the browser but sends nothing anywhere, and it says so rather
 * than showing a success message for an enquiry nobody would receive.
 *
 * `method="post"` keeps personal details out of the page address even if the
 * form is submitted before the page's JavaScript has loaded. The form is never
 * swapped out after loading, so answers typed early on a slow phone are kept.
 */
export function EnquiryForm({ services }: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [type, setType] = useState<EnquiryType>('project')
  const [notConnected, setNotConnected] = useState(false)
  const isProject = type === 'project'

  // A choice made before JavaScript loaded is already in the page: adopt it.
  const adoptEarlyChoice = useCallback((radio: HTMLInputElement | null) => {
    if (radio?.checked && radio.value === 'general') setType('general')
  }, [])

  const selectService = useCallback(
    (slug: string) => {
      const select = formRef.current?.elements.namedItem('service')
      if (select instanceof HTMLSelectElement && services.some((service) => service.value === slug)) select.value = slug
    },
    [services],
  )

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotConnected(true)
  }

  return (
    <form ref={formRef} method="post" onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <Suspense fallback={null}>
        <ServiceFromUrl onService={selectService} />
      </Suspense>
      <fieldset className="sm:col-span-2">
        <legend className="text-[0.9375rem] font-medium">What is it about?</legend>
        <div className="mt-3 grid grid-cols-2">
          {TYPES.map((option) => (
            <label
              key={option.value}
              className={cn(
                'flex h-12 cursor-pointer items-center justify-center gap-2.5 border border-subtle px-3 text-center text-[0.9375rem] font-medium',
                'first:rounded-l-xs first:border-r-0 last:rounded-r-xs last:border-l',
                'has-checked:border-ink has-checked:bg-ink has-checked:text-canvas',
                'has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--focus-ring)',
              )}
            >
              <input
                type="radio"
                name="enquiryType"
                value={option.value}
                ref={adoptEarlyChoice}
                defaultChecked={option.value === 'project'}
                onChange={() => setType(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <TextField id="name" label="Your name" autoComplete="name" maxLength={100} />
      <TextField id="phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
      <div className={cn(!isProject && 'sm:col-span-2')}>
        <TextField id="email" label="Email" type="email" autoComplete="email" maxLength={200} optional />
      </div>

      {isProject ? (
        <>
          <SelectField
            id="service"
            label="Service required"
            options={services}
            placeholderOption="Select a service"
            optional
          />
          <TextField id="location" label="Project location" hint="Area or locality, e.g. Kolar Road" maxLength={200} optional />
          <TextField id="budget" label="Estimated budget" hint="A rough figure is fine" maxLength={100} optional />
          <div className="sm:col-span-2">
            <TextAreaField id="details" label="Plot and project details" hint="Plot size, number of floors, when you hope to start" maxLength={3000} optional />
          </div>
        </>
      ) : (
        <>
          <div className="sm:col-span-2">
            <TextField id="subject" label="Subject" maxLength={150} optional />
          </div>
          <div className="sm:col-span-2">
            <TextAreaField id="message" label="Message" maxLength={3000} />
          </div>
        </>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" variant="accent" size="lg" icon="arrow-right" className="w-full sm:w-auto">
          Send enquiry
        </Button>
        <p className="mt-4 text-sm text-muted">
          We use these details only to reply to your enquiry. See our{' '}
          <Link href="/privacy-policy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <div role="status">
          {notConnected ? (
            <p className="mt-6 border-l-2 border-accent bg-accent-soft px-5 py-4">
              This form is not connected yet, so nothing was sent. Please call or message us on WhatsApp instead.
            </p>
          ) : null}
        </div>
      </div>
    </form>
  )
}

/** Applies `/contact?service=<slug>`. Reads the URL, so it sits in its own <Suspense> and renders nothing. */
function ServiceFromUrl({ onService }: { onService: (slug: string) => void }) {
  const requested = useSearchParams().get('service')
  useEffect(() => {
    if (requested) onService(requested)
  }, [requested, onService])
  return null
}
