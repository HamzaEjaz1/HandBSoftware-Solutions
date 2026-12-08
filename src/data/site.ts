export const SITE_URL = 'https://handbsoftwaresolutions.com'

export const SITE = {
  name: 'H&B Software Solutions',
  legalName: 'H and B Software Solutions Private Limited',
  url: SITE_URL,
  email: 'handbsoftwaresolutions@gmail.com',
  phoneDisplay: '+92 343 9024736',
  phoneTel: '+923439024736',
  whatsapp: '923439024736',
  logo: `${SITE_URL}/logo.png`,
  locale: 'en_PK',
  address: {
    line: 'Office 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad, Pakistan',
    street: 'Office 256, 2nd Floor, Swiss Center, D-12 Markaz',
    locality: 'Islamabad',
    region: 'Islamabad Capital Territory',
    postalCode: '44000',
    country: 'Pakistan',
    countryCode: 'PK',
  },
  geo: {
    latitude: 33.7005896,
    longitude: 72.9502551,
  },
  mapsUrl: 'https://maps.app.goo.gl/kBgCqbK9SQCmN3KPA',
  mapsEmbed:
    'https://maps.google.com/maps?q=H+and+B+Software+Solutions+Private+Limited&ll=33.7005896,72.9502551&z=16&output=embed',
  localPath: '/software-company-d12-markaz-islamabad',
} as const

export const HOME_SEO = {
  title: 'Software Company in Islamabad | H&B',
  description:
    'H&B Software Solutions is a software company in Islamabad. We build websites, mobile apps, and AI products from D-12 Markaz. Get a free quote in 24 hours.',
} as const

export const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/${SITE.whatsapp}`,
    icon: 'whatsapp' as const,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/people/H-and-B-Software-Solutions/61593887447436/',
    icon: 'facebook' as const,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/handbsoftwaresolutions',
    icon: 'instagram' as const,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/h-and-b-software-solutions/',
    icon: 'linkedin' as const,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@HandBSoftware-Solutions',
    icon: 'youtube' as const,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@h.and.b.softwares',
    icon: 'tiktok' as const,
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/HandBSoftware-Solutions',
    icon: 'x' as const,
  },
]

export const SAME_AS = SOCIAL_LINKS.filter((item) => item.id !== 'whatsapp').map((item) => item.href)

export function absoluteUrl(path = '/') {
  if (path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
