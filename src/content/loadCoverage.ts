export type CoverageSection = {
  heading: string
  body: string
}

export type CoverageLink = {
  to: string
  label: string
  detail: string
}

export type CoverageContent = {
  path: string
  indexable: boolean
  title: string
  description: string
  eyebrow: string
  headline: string
  lead: string
  sections: CoverageSection[]
  points: string[]
  linksTitle: string
  links: CoverageLink[]
  faqs: { q: string; a: string }[]
  crumbs: { to: string; label: string }[]
  updated: string
}

const modules = import.meta.glob('./coverage/**/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, CoverageContent>

const pages = new Map<string, CoverageContent>()
for (const page of Object.values(modules)) {
  pages.set(page.path, page)
}

export function getCoveragePage(path: string) {
  return pages.get(path)
}

export function allCoveragePages() {
  return [...pages.values()]
}
