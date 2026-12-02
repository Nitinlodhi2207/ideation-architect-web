/**
 * Builders for direct-contact links (ARCHITECTURE §8.7). Pure functions, so
 * they work in server and client components and are unit tested.
 */

const digitsOf = (value: string) => value.replace(/\D/g, '')

/** Normalises an Indian number to international digits: "098765 43210" → "919876543210". */
export function toInternationalDigits(phone: string, defaultCountryCode = '91'): string {
  let digits = digitsOf(phone)
  if (digits.startsWith('00')) digits = digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  if (digits.length === 10) digits = `${defaultCountryCode}${digits}`
  return digits
}

/** `tel:` link in international format. */
export function telHref(phone: string): string {
  return `tel:+${toInternationalDigits(phone)}`
}

/** Official WhatsApp click-to-chat link (wa.me), with an optional pre-filled message. */
export function whatsappHref(phone: string, message?: string): string {
  const base = `https://wa.me/${toInternationalDigits(phone)}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** `mailto:` link with an optional subject. */
export function mailtoHref(email: string, subject?: string): string {
  const address = email.trim()
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`
}
