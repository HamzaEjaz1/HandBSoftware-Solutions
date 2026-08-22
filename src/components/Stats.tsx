import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Reveal } from './Reveal'
import { useCountUp } from '../hooks/useCountUp'
import './Stats.css'

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const markets = useCountUp(5, inView, 1200, '+')
  const services = useCountUp(11, inView, 1200, '+')
  const solutions = useCountUp(10, inView, 1200, '+')
  const countries = useCountUp(5, inView)

  const items = [
    { label: 'Global Markets', value: markets },
    { label: 'Core Services', value: services },
    { label: 'Technology & Business Solutions', value: solutions },
    { label: 'Countries Served', value: countries },
  ]

  return (
    <section className="section section-soft stats-section">
      <div className="container" ref={ref}>
        <div className="grid-4">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08} className="stat-card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
