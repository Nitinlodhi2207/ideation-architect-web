import { describe, expect, it } from 'vitest'

import { MOBILE_NAV_TABS } from '@/components/layout/MobileBottomNav'
import { isActivePath } from '@/components/layout/NavLinks'
import { mailtoHref, telHref, toInternationalDigits, whatsappHref } from '@/lib/contact'
import imageLoader from '@/lib/image-loader'

describe('contact links', () => {
  it.each([
    ['+91 98765 43210', '919876543210'],
    ['98765 43210', '919876543210'],
    ['098765-43210', '919876543210'],
    ['0091 98765 43210', '919876543210'],
    ['(+91) 98765-43210', '919876543210'],
  ])('normalises %s → %s', (input, expected) => {
    expect(toInternationalDigits(input)).toBe(expected)
  })

  it('builds tel: links in international format', () => {
    expect(telHref('98765 43210')).toBe('tel:+919876543210')
  })

  it('builds official wa.me links with an encoded message', () => {
    expect(whatsappHref('+91 98765 43210')).toBe('https://wa.me/919876543210')
    expect(whatsappHref('+91 98765 43210', 'Hi, plot in Kolar & Vastu?')).toBe(
      'https://wa.me/919876543210?text=Hi%2C%20plot%20in%20Kolar%20%26%20Vastu%3F',
    )
  })

  it('builds mailto: links', () => {
    expect(mailtoHref(' hello@example.com ')).toBe('mailto:hello@example.com')
    expect(mailtoHref('a@b.in', 'Project enquiry')).toBe('mailto:a@b.in?subject=Project%20enquiry')
  })
})

describe('image loader', () => {
  it('asks the Sanity CDN for the requested width, quality and best format', () => {
    const url = new URL(imageLoader({ src: 'https://cdn.sanity.io/images/p/d/abc-800x600.jpg', width: 640 }))
    expect(url.searchParams.get('w')).toBe('640')
    expect(url.searchParams.get('q')).toBe('75')
    expect(url.searchParams.get('auto')).toBe('format')
    expect(url.searchParams.get('fit')).toBe('max')
  })

  it('handles the demo photo CDN and keeps an explicit fit/crop', () => {
    const url = new URL(
      imageLoader({ src: 'https://images.unsplash.com/photo-1?fit=crop&rect=0,0,10,10', width: 1080, quality: 60 }),
    )
    expect(url.searchParams.get('w')).toBe('1080')
    expect(url.searchParams.get('q')).toBe('60')
    expect(url.searchParams.get('fit')).toBe('crop')
    expect(url.searchParams.get('rect')).toBe('0,0,10,10')
  })

  it('leaves unknown hosts untouched and serves local files as-is', () => {
    expect(imageLoader({ src: 'https://example.org/a.jpg', width: 640 })).toBe('https://example.org/a.jpg')
    expect(imageLoader({ src: '/icon.svg', width: 64 })).toBe('/icon.svg?w=64')
  })
})

describe('navigation active state', () => {
  it.each([
    ['/', '/', true],
    ['/services', '/', false],
    ['/services', '/services', true],
    ['/services/architecture', '/services', true],
    ['/servicesx', '/services', false],
    ['/blog', '/projects', false],
  ])('pathname %s, link %s → %s', (pathname, href, expected) => {
    expect(isActivePath(pathname, href)).toBe(expected)
  })

  it('defines the five mobile bottom navigation tabs in order', () => {
    expect(MOBILE_NAV_TABS.map(({ label, href }) => ({ label, href }))).toEqual([
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Projects', href: '/projects' },
      { label: 'Articles', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ])
  })
})
