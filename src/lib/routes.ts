import type { To } from 'react-router-dom'

export type HomeSectionId =
  | 'home'
  | 'work'
  | 'services'
  | 'why'
  | 'global'
  | 'construction'
  | 'blogs'
  | 'local'
  | 'careers'
  | 'contact'

/** Internal routes and hash anchors — keep in sync with section ids on HomePage */
export const ROUTES = {
  home: '/',
  blogs: '/blogs',
  homeSections: {
    home: homeSection('home'),
    work: homeSection('work'),
    services: homeSection('services'),
    why: homeSection('why'),
    global: homeSection('global'),
    construction: homeSection('construction'),
    blogs: homeSection('blogs'),
    local: homeSection('local'),
    contact: homeSection('contact'),
  },
  contact: '/contact',
  local: '/software-company-d12-markaz-islamabad',
  careers: '/careers',
  industries: '/industries',
  caseStudies: '/case-studies',
  caseStudy: (slug: string) => `/case-studies/${slug}`,
  service: (slug: string) => `/services/${slug}`,
  blog: (slug: string) => `/blogs/${slug}`,
} as const

export function homeSection(id: HomeSectionId): To {
  return { pathname: '/', hash: `#${id}` }
}

export function sectionIdFromTo(to: To): HomeSectionId | null {
  if (typeof to === 'string') {
    const hashIndex = to.indexOf('#')
    if (hashIndex === -1) return null
    return to.slice(hashIndex + 1) as HomeSectionId
  }
  if (to.hash) {
    return to.hash.replace(/^#/, '') as HomeSectionId
  }
  return null
}

export function isExternalHref(href: string) {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href)
}

export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior, block: 'start' })
  return true
}

export function scrollToSectionWhenReady(id: string, behavior: ScrollBehavior = 'smooth') {
  let attempts = 0
  const maxAttempts = 40

  const tryScroll = () => {
    if (scrollToSection(id, behavior)) return
    if (attempts++ < maxAttempts) {
      requestAnimationFrame(tryScroll)
    }
  }

  requestAnimationFrame(tryScroll)
}
