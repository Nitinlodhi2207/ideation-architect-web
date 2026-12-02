import { Archivo } from 'next/font/google'

/**
 * Brand typeface (docs/DESIGN_SYSTEM.md §3): Archivo, one variable family with
 * width and weight axes. Wide heavy capitals for the hero, wide bold headings,
 * normal-width body text. Self-hosted by next/font at build time (no requests
 * to Google from visitors) with a size-adjusted fallback to avoid layout shift.
 */
export const fontArchivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
})
