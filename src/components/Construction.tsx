import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import { ROUTES } from '../lib/routes'
import { SectionBackdrop } from './SectionBackdrop'
import './Construction.css'

const CONSTRUCTION_CARDS = [
  {
    title: 'Construction Estimation',
    href: ROUTES.service('construction-estimation-software'),
    items: [
      'Labor & material cost estimation',
      'Trade-wise & tender estimates',
      'Budget preparation & cost analysis',
      'Estimate review',
    ],
  },
  {
    title: 'Bill of Quantities (BOQ)',
    href: ROUTES.service('boq-material-takeoff'),
    items: [
      'Detailed & trade-wise BOQ',
      'Tender BOQ & quantity schedules',
      'Labor quantity breakdown',
      'Unit-rate analysis & verification',
    ],
  },
  {
    title: 'Material Takeoff',
    href: ROUTES.service('boq-material-takeoff'),
    items: [
      'Concrete, rebar & structural steel',
      'Masonry, drywall & flooring',
      'Roofing, doors & finishes',
      'Electrical, plumbing & HVAC',
    ],
  },
]

export function Construction() {
  return (
    <section id="construction" className="section construction">
      <SectionBackdrop variant="waves" />
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Construction Solutions</p>
          <h2 className="section-title">Construction Solutions</h2>
          <p className="section-lead">
            Accurate Quantities. Reliable Estimates. Smarter Construction Decisions.
          </p>
          <p className="section-lead" style={{ marginTop: '0.75rem' }}>
            Professional construction estimation and quantity surveying support for
            contractors, builders, developers, subcontractors, architects, engineers,
            and project owners.
          </p>
        </Reveal>

        <div className="grid-3 construction-cards">
          {CONSTRUCTION_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08} className="construction-card">
              <h3>
                <Link to={card.href}>
                  {card.title} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </h3>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to={card.href} className="construction-card-link">
                View details <ArrowRight size={14} />
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="btn-row">
          <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-primary">
            Request a Construction Estimate <ArrowRight size={18} />
          </MagneticButton>
          <MagneticButton as="a" to={ROUTES.service('construction-estimation-software')} className="btn btn-ghost">
            Talk to Our Estimating Team
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
