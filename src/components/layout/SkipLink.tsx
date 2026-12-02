/** First focusable element on every page: lets keyboard users jump past the header (WCAG 2.4.1). */
export function SkipLink({ targetId = 'main' }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-canvas"
    >
      Skip to main content
    </a>
  )
}
