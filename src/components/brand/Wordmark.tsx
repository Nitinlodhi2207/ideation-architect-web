import { cn } from '@/lib/cn'

/**
 * PLACEHOLDER LOGO (ISSUES I-001, DECISIONS C-005).
 * Typographic wordmark in the brand fonts, used until Midgrow delivers the
 * final logo files. It will then be replaced by the logo uploaded in Sanity
 * Site Settings.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span className="font-display text-[1.3rem] font-extrabold tracking-[-0.02em] [font-stretch:115%]">Ideation</span>
      {/* The space keeps the text content "Ideation Architect" (WCAG 2.5.3 Label in Name). */}{' '}
      <span className="mt-[0.3rem] text-[0.59rem] font-semibold tracking-[0.46em] uppercase">Architect</span>
    </span>
  )
}
