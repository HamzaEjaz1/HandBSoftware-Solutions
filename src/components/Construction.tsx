import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import { ROUTES } from '../lib/routes'
import { SectionBackdrop } from './SectionBackdrop'
import './Construction.css'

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
          {[
            {
              title: 'Construction Estimation',
              items: [
                'Labor & material cost estimation',
                'Trade-wise & tender estimates',
                'Budget preparation & cost analysis',
                'Estimate review',
              ],
            },
            {
              title: 'Bill of Quantities (BOQ)',
              items: [
                'Detailed & trade-wise BOQ',
                'Tender BOQ & quantity schedules',
                'Labor quantity breakdown',
                'Unit-rate analysis & verification',
              ],
            },
            {
              title: 'Material Takeoff',
              items: [
                'Concrete, rebar & structural steel',
                'Masonry, drywall & flooring',
                'Roofing, doors & finishes',
                'Electrical, plumbing & HVAC',
              ],
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08} className="construction-card">
              <h3>{card.title}</h3>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="btn-row">
          <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-primary">
            Request a Construction Estimate <ArrowRight size={18} />
          </MagneticButton>
          <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-ghost">
            Talk to Our Estimating Team
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
