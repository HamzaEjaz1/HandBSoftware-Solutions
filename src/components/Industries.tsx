import {
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Package,
  Rocket,
  ShoppingBag,
  Store,
  Truck,
  ArrowRight,
} from 'lucide-react'
import { Reveal } from './Reveal'
import './Industries.css'

const industries = [
  { icon: Building2, title: 'Construction & Real Estate' },
  { icon: ShoppingBag, title: 'E-Commerce' },
  { icon: HeartPulse, title: 'Healthcare' },
  { icon: Landmark, title: 'Finance & Professional Services' },
  { icon: GraduationCap, title: 'Education' },
  { icon: Truck, title: 'Logistics & Transportation' },
  { icon: Store, title: 'Retail' },
  { icon: Rocket, title: 'Startups & Technology Companies' },
  { icon: Package, title: 'Small & Medium-Sized Businesses' },
]

export function Industries() {
  return (
    <section id="industries" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Industries</p>
          <h2 className="section-title">Industries We Serve</h2>
        </Reveal>
        <div className="grid-3">
          {industries.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={i * 0.05} className="industry-card">
                <div className="industry-icon">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <span className="industry-arrow">
                  Explore <ArrowRight size={16} />
                </span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
