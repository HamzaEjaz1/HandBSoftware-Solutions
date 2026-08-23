import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import { ROUTES } from '../lib/routes'
import { SectionBackdrop } from './SectionBackdrop'
import './CTA.css'

export function CTA() {
  return (
    <section className="section cta-section">
      <SectionBackdrop variant="pulse" />
      <div className="cta-glow" aria-hidden="true" />
      <div className="container cta-inner">
        <Reveal>
          <p className="eyebrow">Ready to build?</p>
          <h2 className="cta-title">
            Let&apos;s turn your vision into a{' '}
            <span className="gradient-text">high-performance</span> product.
          </h2>
          <p className="cta-lead">
            Book a free strategy call. We&apos;ll map your goals, recommend the right
            tech stack, and show you what&apos;s possible. No commitment required.
          </p>
          <div className="btn-row cta-actions">
            <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-primary glow-btn">
              Book a Call <ArrowUpRight size={18} />
            </MagneticButton>
            <MagneticButton as="a" href="mailto:handbsoftwaresolutions@gmail.com" className="btn btn-ghost">
              handbsoftwaresolutions@gmail.com
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
