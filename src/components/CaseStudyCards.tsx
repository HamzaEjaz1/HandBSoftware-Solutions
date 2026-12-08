import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES, caseStudiesForService } from '../data/caseStudies'
import { ROUTES } from '../lib/routes'
import '../pages/CaseStudies.css'

export function RelatedCaseStudies({ serviceSlug, limit = 2 }: { serviceSlug: string; limit?: number }) {
  const studies = caseStudiesForService(serviceSlug).slice(0, limit)
  if (studies.length === 0) return null

  return (
    <section className="study-related-services">
      <h2>Case studies</h2>
      <div className="study-card-grid">
        {studies.map((study) => (
          <Link key={study.slug} to={ROUTES.caseStudy(study.slug)} className="study-card glass-panel">
            <img src={study.cover} alt={`${study.name}: ${study.headline}`} loading="lazy" decoding="async" />
            <div>
              <strong>{study.name}</strong>
              <span>{study.headline}</span>
            </div>
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
    </section>
  )
}

export function CaseStudyCards() {
  return (
    <div className="study-card-grid">
      {CASE_STUDIES.map((study) => (
        <Link key={study.slug} to={ROUTES.caseStudy(study.slug)} className="study-card glass-panel">
          <img src={study.cover} alt={`${study.name}: ${study.headline}`} loading="lazy" decoding="async" />
          <div>
            <strong>{study.name}</strong>
            <span>{study.headline}</span>
          </div>
          <ArrowUpRight size={16} />
        </Link>
      ))}
    </div>
  )
}
