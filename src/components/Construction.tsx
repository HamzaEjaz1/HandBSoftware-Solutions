import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import { useCountUp } from '../hooks/useCountUp'
import './Construction.css'

const boqRows = [
  { item: 'Concrete', qty: '245 m³', cost: '$48,200' },
  { item: 'Steel', qty: '38 t', cost: '$52,700' },
  { item: 'Masonry', qty: '12,400 pcs', cost: '$18,900' },
  { item: 'Flooring', qty: '1,860 m²', cost: '$27,400' },
  { item: 'Electrical', qty: 'Lot', cost: '$31,250' },
  { item: 'Plumbing', qty: 'Lot', cost: '$22,800' },
]

const materials = [
  'Concrete',
  'Rebar',
  'Structural Steel',
  'Masonry',
  'Flooring',
  'Roofing',
  'Electrical',
  'Plumbing',
  'HVAC',
]

const timeline = [
  'Drawings',
  'Takeoff',
  'BOQ',
  'Estimation',
  'Review',
  'Final Delivery',
]

export function Construction() {
  const dashRef = useRef<HTMLDivElement>(null)
  const inView = useInView(dashRef, { once: true, amount: 0.35 })
  const project = useCountUp(286400, inView)
  const material = useCountUp(142800, inView)
  const labor = useCountUp(98400, inView)
  const total = useCountUp(527600, inView)

  return (
    <section id="construction" className="section section-dark construction">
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

        <div className="btn-row" style={{ marginBottom: '3rem' }}>
          <MagneticButton as="a" href="#contact" className="btn btn-primary">
            Request a Construction Estimate <ArrowRight size={18} />
          </MagneticButton>
          <MagneticButton as="a" href="#contact" className="btn btn-secondary">
            Talk to Our Estimating Team
          </MagneticButton>
        </div>

        <div ref={dashRef} className={`estimate-dash ${inView ? 'is-active' : ''}`}>
          <Reveal>
            <h3>Construction Estimating Dashboard</h3>
          </Reveal>
          <div className="estimate-grid">
            {[
              ['Project Cost', project],
              ['Material Cost', material],
              ['Labor Cost', labor],
              ['Total Estimate', total],
            ].map(([label, value]) => (
              <div key={label as string} className="estimate-metric">
                <span>{label as string}</span>
                <strong>${value}</strong>
              </div>
            ))}
          </div>
          <div className="estimate-chart" aria-hidden="true">
            <span style={{ width: '72%' }} />
            <span style={{ width: '58%' }} />
            <span style={{ width: '45%' }} />
            <span style={{ width: '83%' }} />
          </div>
        </div>

        <div className="boq-block">
          <Reveal>
            <h3>Bill of Quantities</h3>
          </Reveal>
          <div className="boq-table" role="table" aria-label="Sample bill of quantities">
            <div className="boq-row head" role="row">
              <span>Item</span>
              <span>Quantity</span>
              <span>Cost</span>
            </div>
            {boqRows.map((row, i) => (
              <Reveal
                key={row.item}
                delay={0.06 * i}
                className="boq-row"
                role="row"
              >
                <span className="boq-item">
                  <i />
                  {row.item}
                </span>
                <span className="boq-qty">{row.qty}</span>
                <span>{row.cost}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="takeoff-block">
          <Reveal>
            <h3>Material Takeoff Workflow</h3>
            <p>Drawing → Measurement → Quantity → Material List</p>
          </Reveal>
          <div className="takeoff-layout">
            <Reveal className="blueprint" direction="left">
              <div className="measure-line h" />
              <div className="measure-line v" />
              <div className="blueprint-shape" />
            </Reveal>
            <div className="material-list">
              {materials.map((m, i) => (
                <Reveal key={m} delay={0.05 * i} className="material-chip">
                  {m}
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="construction-timeline">
          <Reveal>
            <h3>Construction Process</h3>
          </Reveal>
          <div className="timeline-track" aria-label="Construction process timeline">
            {timeline.map((step, i) => (
              <Reveal key={step} delay={0.07 * i} className="timeline-step">
                <div className="timeline-dot">{i + 1}</div>
                <span>{step}</span>
                {i < timeline.length - 1 ? <div className="timeline-connector" /> : null}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
