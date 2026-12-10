import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { InteractiveFaqList } from '../components/InteractiveFaqList'
import { InteractiveLinkGrid } from '../components/InteractiveLinkGrid'
import { InteractiveSections, LeadHighlights } from '../components/InteractiveSections'
import { Seo } from '../components/Seo'
import { QuoteActions } from '../components/QuoteActions'
import { Reveal } from '../components/Reveal'
import { SITE, absoluteUrl } from '../data/site'
import './OfferPage.css'

export type OfferLink = {
  to: string
  label: string
  detail: string
}

type Crumb = { to: string; label: string }

type Props = {
  title: string
  description: string
  path: string
  eyebrow: string
  headline: string
  lead: string
  points: string[]
  linksTitle: string
  links: OfferLink[]
  faqs: { q: string; a: string }[]
  crumbs: Crumb[]
  sections?: { heading: string; body: string }[]
  indexable?: boolean
  updated?: string
}

export function OfferPage({
  title,
  description,
  path,
  eyebrow,
  headline,
  lead,
  points,
  linksTitle,
  links,
  faqs,
  crumbs,
  sections = [],
  indexable = true,
}: Props) {
  const url = absoluteUrl(path)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#business` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: absoluteUrl(crumb.to),
      })),
    },
    ...(faqs.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: headline,
      description,
      url,
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: headline,
    },
  ]

  return (
    <article className="offer-page">
      <Seo
        title={title}
        description={description}
        path={path}
        jsonLd={jsonLd}
        indexable={indexable}
      />
      <div className="container">
        <nav className="offer-crumbs" aria-label="Breadcrumb">
          {crumbs.map((crumb, index) => (
            <span key={crumb.to}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === crumbs.length - 1 ? (
                <span>{crumb.label}</span>
              ) : (
                <Link to={crumb.to}>{crumb.label}</Link>
              )}
            </span>
          ))}
        </nav>

        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="section-title section-title-wide">{headline}</h1>
          <LeadHighlights lead={lead} />
          <p className="offer-note">
            Delivered remotely by {SITE.name}. Office: {SITE.address.line}.
          </p>
        </Reveal>

        {sections.length > 0 && (
          <Reveal>
            <InteractiveSections sections={sections} defaultOpenCount={2} />
          </Reveal>
        )}

        <Reveal>
          <QuoteActions />
        </Reveal>

        <Reveal className="offer-points">
          <h2>What this covers</h2>
          <ul>
            {points.map((point) => (
              <li key={point}>
                <CheckCircle2 size={18} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="offer-links">
          <InteractiveLinkGrid title={linksTitle} links={links} />
        </Reveal>

        <Reveal className="offer-faqs">
          <InteractiveFaqList faqs={faqs} />
        </Reveal>
      </div>
    </article>
  )
}
