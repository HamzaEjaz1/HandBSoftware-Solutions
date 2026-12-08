export type Industry = {
  slug: string
  name: string
  summary: string
  needs: string
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'construction-real-estate',
    name: 'Construction & Real Estate',
    summary:
      'Software for contractors, developers, and property teams that live in drawings, estimates, and site updates.',
    needs:
      'Estimation tools, BOQ workflows, project portals, contractor websites, and client reporting.',
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce',
    summary:
      'Stores and commerce platforms that need fast pages, clear catalogs, and checkout that actually completes.',
    needs:
      'Storefronts, product search, payments, inventory views, and support automation.',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    summary:
      'Digital tools for clinics, health brands, and care operations that need calm interfaces and careful data handling.',
    needs:
      'Booking sites, patient portals, internal tools, and assistants that stay within approved content.',
  },
  {
    slug: 'finance',
    name: 'Finance & Professional Services',
    summary:
      'Websites and systems for firms that sell trust: finance, legal, consulting, and advisory practices.',
    needs:
      'Service sites, client portals, document workflows, and CRM that matches how partners sell.',
  },
  {
    slug: 'education',
    name: 'Education',
    summary:
      'Platforms for institutes, trainers, and education companies that need enrollment, content, and student communication.',
    needs:
      'Course sites, learning portals, admissions flows, and chat support for common questions.',
  },
  {
    slug: 'logistics',
    name: 'Logistics & Transportation',
    summary:
      'Operations software for teams that move goods and need dispatch, tracking, and customer updates in one place.',
    needs:
      'Dashboards, booking portals, status notifications, and internal tools for coordinators.',
  },
  {
    slug: 'retail',
    name: 'Retail',
    summary:
      'Digital presence and tools for retailers that sell in-store, online, or both.',
    needs:
      'Catalog sites, promotions, loyalty-ready customer records, and staff dashboards.',
  },
  {
    slug: 'startups',
    name: 'Startups & Technology Companies',
    summary:
      'Product engineering for founders who need an MVP, a sharper product, or a team that can ship the next release.',
    needs:
      'SaaS builds, mobile apps, AI features, and design systems that can grow past the first launch.',
  },
  {
    slug: 'smb',
    name: 'Small & Medium-Sized Businesses',
    summary:
      'Practical websites and software for owner-led companies that need leads, operations, and a system they can run.',
    needs:
      'Business websites, simple CRMs, chat support, and tools that replace scattered spreadsheets.',
  },
]

export function getIndustry(slug: string | undefined) {
  return INDUSTRIES.find((industry) => industry.slug === slug)
}
