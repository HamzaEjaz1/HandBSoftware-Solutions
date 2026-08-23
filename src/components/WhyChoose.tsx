import {
  Building2,
  CircuitBoard,
  Expand,
  Network,
  Target,
  Workflow,
} from 'lucide-react'
import { Reveal } from './Reveal'
import './Industries.css'

const features = [
  {
    icon: Target,
    title: 'Business-Focused',
    text: 'Solutions designed around your actual business objectives.',
  },
  {
    icon: Expand,
    title: 'Scalable Solutions',
    text: 'Technology and services designed to grow with your business.',
  },
  {
    icon: CircuitBoard,
    title: 'AI & Automation Ready',
    text: 'Reduce repetitive work and improve operational efficiency.',
  },
  {
    icon: Building2,
    title: 'Construction Expertise',
    text: 'Professional support for estimation, BOQ, and material takeoff.',
  },
  {
    icon: Workflow,
    title: 'End-to-End Delivery',
    text: 'From strategy and design to development, deployment, and support.',
  },
  {
    icon: Network,
    title: 'Flexible Engagement',
    text: 'Project-based work, dedicated teams, staff augmentation, and partnerships.',
  },
]

export function WhyChoose() {
  return (
    <section id="why" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Why Choose H&B</p>
          <h2 className="section-title">Why Businesses Choose H&B</h2>
        </Reveal>
        <div className="grid-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 0.07} className="card why-card">
                <div className="service-icon">
                  <Icon size={22} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
