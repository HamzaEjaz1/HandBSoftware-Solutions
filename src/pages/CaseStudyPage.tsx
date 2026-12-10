import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { StudyGallery } from '../components/StudyGallery'
import { CaseStudyForm } from '../components/CaseStudyForm'
import { getCaseStudy, CASE_STUDIES } from '../data/caseStudies'
import { coverCardSize, coverCardSrc, coverSrcSet } from '../lib/imageSize'
import { SITE, absoluteUrl } from '../data/site'
import { ROUTES } from '../lib/routes'
import { breadcrumbJsonLd } from '../lib/jsonld'
import { NotFoundPage } from './NotFoundPage'
import './CaseStudies.css'

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const study = getCaseStudy(slug)
  if (!study) return <NotFoundPage />

  const path = `/case-studies/${study.slug}`
  const others = CASE_STUDIES.filter((item) => item.slug !== study.slug)

  return (
    <article className="study-page">
      <Seo
        title={`${study.name} case study | ${study.headline} | H&B`}
        description={study.summary}
        path={path}
        type="article"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `${study.name}: ${study.headline}`,
            headline: `${study.name}: ${study.headline}`,
            description: study.summary,
            image: `${SITE.url}${study.cover}`,
            url: absoluteUrl(path),
            creator: { '@id': `${SITE.url}/#business` },
            author: { '@id': `${SITE.url}/#business` },
            publisher: { '@id': `${SITE.url}/#business` },
            mainEntityOfPage: absoluteUrl(path),
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case studies', path: '/case-studies' },
            { name: study.name, path },
          ]),
        ]}
      />
      <div className="container">
        <p className="study-crumbs">
          <Link to="/case-studies">Case studies</Link>
          <span> / {study.name}</span>
        </p>
        <p className="eyebrow">{study.industry}</p>
        <h1 className="section-title section-title-wide">{study.name}</h1>
        <p className="section-lead study-summary">{study.headline}</p>
        <p className="study-summary">{study.summary}</p>
        {study.liveUrl && (
          <p>
            <a href={study.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit {study.liveUrl.replace(/^https?:\/\//, '')}
            </a>
          </p>
        )}

        <table className="study-facts">
          <tbody>
            <tr>
              <th>Client</th>
              <td>{study.client}</td>
            </tr>
            <tr>
              <th>Industry</th>
              <td>{study.industry}</td>
            </tr>
            <tr>
              <th>Platform</th>
              <td>{study.platform}</td>
            </tr>
            <tr>
              <th>Services</th>
              <td>{study.services}</td>
            </tr>
            <tr>
              <th>Stack</th>
              <td>{study.stack}</td>
            </tr>
            <tr>
              <th>Timeline</th>
              <td>{study.timeline}</td>
            </tr>
          </tbody>
        </table>

        <section className="study-block">
          <h2>Problem</h2>
          <p>{study.challenge}</p>
        </section>
        <section className="study-block">
          <h2>Solution</h2>
          <p>{study.approach}</p>
          <ul>
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="study-block">
          <h2>Tech stack</h2>
          <p>
            {study.name} was built with {study.stack}. Platform: {study.platform}. Services on the
            engagement: {study.services}.
          </p>
        </section>
        <section className="study-block">
          <h2>Screenshots</h2>
          <StudyGallery images={study.images} />
        </section>
        <section className="study-block">
          <h2>Results</h2>
          <div className="study-results">
            {study.results.map((result) => (
              <div key={result.label} className="glass-panel">
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
          <h2>Client quote</h2>
          {study.quote && study.quoteBy ? (
            <blockquote className="study-quote glass-panel">
              <p>“{study.quote}”</p>
              <footer>— {study.quoteBy}</footer>
            </blockquote>
          ) : (
            <p className="study-quote-placeholder">Client quote to be added.</p>
          )}
        </section>

        <section className="study-bottom">
          <div className="study-cta-copy glass-panel">
            <h2>{study.cta}</h2>
            <p className="study-contact-line">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {' · '}
              <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
              <br />
              {SITE.address.line}
            </p>
          </div>
          <div className="glass-panel">
            <CaseStudyForm projectHint={study.name} />
          </div>
        </section>

        <section className="study-block">
          <h2>More case studies</h2>
          <div className="study-card-grid">
            {others.map((item) => (
              <Link key={item.slug} to={ROUTES.caseStudy(item.slug)} className="study-card glass-panel">
                <img
                  src={coverCardSrc(item.cover)}
                  srcSet={coverSrcSet(item.cover)}
                  sizes="(max-width: 600px) 92vw, 400px"
                  alt={`${item.name}: ${item.headline}`}
                  width={coverCardSize(item.cover).width}
                  height={coverCardSize(item.cover).height}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.headline}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
