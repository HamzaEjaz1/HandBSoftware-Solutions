import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './Reveal'
import './Process.css'

const steps = [
  {
    title: 'Discover',
    text: 'Understand your business, challenges, users, and goals.',
  },
  {
    title: 'Strategize',
    text: 'Define technology, features, workflows, and project roadmap.',
  },
  {
    title: 'Plan',
    text: 'Organize requirements, resources, timelines, and deliverables.',
  },
  {
    title: 'Design',
    text: 'Create intuitive UI/UX experiences focused on usability and outcomes.',
  },
  {
    title: 'Develop & Execute',
    text: 'Build, integrate, test, estimate, and continuously improve.',
  },
  {
    title: 'Launch & Scale',
    text: 'Deploy the solution and provide ongoing support and optimization.',
  },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 40%'],
  })
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1])

  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our Process</p>
          <h2 className="section-title">A clear path from idea to growth</h2>
        </Reveal>

        <div className="process-wrap" ref={ref}>
          <div className="process-line" aria-hidden="true">
            <motion.div className="process-line-fill" style={{ scaleX }} />
          </div>
          <div className="process-grid">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06} className="process-step">
                <div className="process-num">0{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
