import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import './CTA.css'

export function CTA() {
  return (
    <section className="section cta-section">
      <div className="cta-particles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties} />
        ))}
      </div>
      <div className="container cta-inner">
        <Reveal>
          <h2>Ready to Build, Automate & Scale?</h2>
          <p>
            Whether you&apos;re starting a new software project, modernizing an existing
            system, automating operations, building a remote technology team, or looking
            for professional construction estimation services, H&B Software Solutions is
            ready to help.
          </p>
          <div className="btn-row">
            <MagneticButton as="a" href="#contact" className="btn btn-primary">
              Start Your Project <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton as="a" href="#contact" className="btn btn-secondary">
              Contact Us
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
