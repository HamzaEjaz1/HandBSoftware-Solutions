export type DaughterCompany = {
  id: string
  name: string
  tagline: string
  description: string
  href: string
  logo: string
  logoAlt: string
}

export const PARENT_COMPANY = {
  name: 'H&B Software Solutions PVT Limited',
  country: 'Pakistan',
  note: 'All daughter companies operate under H&B Software Solutions PVT Limited, Pakistan.',
}

export const DAUGHTER_COMPANIES: DaughterCompany[] = [
  {
    id: 'wrapify-solutions',
    name: 'Wrapify Solutions',
    tagline: 'Software & digital products',
    description:
      'Product engineering, web platforms, and digital solutions for growing businesses.',
    href: 'https://www.wrapifysolutions.com/',
    logo: '/companies/wrapify-solutions.png',
    logoAlt: 'Wrapify Solutions logo',
  },
  {
    id: 'aussie-takeoff',
    name: 'Aussie Takeoff',
    tagline: 'Construction estimation',
    description:
      'Quantity takeoff and estimation expertise for construction projects across Australia.',
    href: 'https://www.aussietakeoff.com/',
    logo: '/companies/aussie-takeoff.png',
    logoAlt: 'Aussie Takeoff logo',
  },
  {
    id: 'wrapify-labs',
    name: 'Wrapify Labs',
    tagline: 'Tech academy & training',
    description:
      'Mentor-led IT courses, portfolio projects, and career-ready training for modern tech skills.',
    href: 'https://www.wrapifylabs.com/',
    logo: '/companies/wrapify-labs.png',
    logoAlt: 'Wrapify Labs logo',
  },
]
