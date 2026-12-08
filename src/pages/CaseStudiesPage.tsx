import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { CaseStudyCards } from '../components/CaseStudyCards'
import { CaseStudyForm } from '../components/CaseStudyForm'
import { SITE } from '../data/site'
import { ROUTES } from '../lib/routes'
import { breadcrumbJsonLd } from '../lib/jsonld'
import './CaseStudies.css'

export function CaseStudiesPage() {
  return (
    <article className="studies-page">
      <Seo
        title="Case Studies | Moonlight, Lumora, ROXCLUB, Sangtrash, Pyncode AI | H&B"
        description="Case studies from H&B Software Solutions: Moonlight, Lumora, ROXCLUB, Sangtrash, and Pyncode AI. Book a call for an app, website, or AI product."
        path="/case-studies"
        jsonLd={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case studies', path: '/case-studies' },
        ])}
      />
      <div className="container">
        <p className="eyebrow">Case studies</p>
        <h1 className="section-title section-title-wide">Work that started as an idea and shipped</h1>
        <p className="section-lead studies-lead">
          Five products we designed and built: wellness apps, a fitness app, a gemstone
          store, and Pyncode AI for restaurant bookings.
        </p>
        <div style={{ marginTop: '1.75rem' }}>
          <CaseStudyCards />
        </div>

        <section id="studies-cta" className="study-bottom">
          <div className="study-cta-copy glass-panel">
            <h2>Your app could be our next case study</h2>
            <p className="section-lead">
              We design and build mobile apps, web platforms, and AI products for startups
              and growing businesses. Every project starts with a focused first milestone,
              clear ownership, and working software before we expand scope.
            </p>
            <ul>
              <li>Free 30-minute discovery call</li>
              <li>Clear plan, timeline, and estimate within 48 hours</li>
              <li>One team for design, development, and launch</li>
            </ul>
            <p className="study-contact-line">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {' · '}
              <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
              <br />
              {SITE.address.line}
            </p>
            <p style={{ marginTop: '0.8rem' }}>
              <Link to={ROUTES.homeSections.contact}>Or use the full contact form</Link>
            </p>
          </div>
          <div className="glass-panel">
            <CaseStudyForm projectHint="H&B" />
          </div>
        </section>
      </div>
    </article>
  )
}
