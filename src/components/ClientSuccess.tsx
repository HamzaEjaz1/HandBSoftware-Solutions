import { Quote } from 'lucide-react'
import { CaseStudyCards } from './CaseStudyCards'
import { Reveal } from './Reveal'
import { SectionBackdrop } from './SectionBackdrop'
import './ClientSuccess.css'

const clients = [
  'Construction',
  'Healthcare',
  'E-Commerce',
  'FinTech',
  'Logistics',
  'Real Estate',
  'SaaS',
  'Enterprise',
]

const testimonials = [
  {
    quote:
      'H&B transformed our operations with AI automation, cutting manual work by 60% and giving us real-time visibility across projects.',
    author: 'Operations Director',
    company: 'Construction Firm · UAE',
  },
  {
    quote:
      'Their team delivered a production-ready SaaS platform on time. Clean architecture, strong communication, and genuine partnership.',
    author: 'Founder',
    company: 'Tech Startup · USA',
  },
  {
    quote:
      'Accurate BOQ and estimation support that helped us win tenders with confidence. Professional, fast, and detail-oriented.',
    author: 'Project Manager',
    company: 'Developer · Pakistan',
  },
]

export function ClientSuccess() {
  return (
    <section id="work" className="section client-success">
      <SectionBackdrop variant="network" />
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Trusted Worldwide</p>
          <h2 className="section-title section-title-wide">
            Powering businesses across industries &amp; continents
          </h2>
        </Reveal>

        <div className="logo-marquee-wrap">
          <div className="logo-marquee" aria-label="Industries we serve">
            {[...clients, ...clients].map((name, i) => (
              <span key={`${name}-${i}`} className="client-logo">
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.company} delay={i * 0.1} className="testimonial-card glass-panel">
              <Quote size={28} className="quote-icon" aria-hidden="true" />
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <footer>
                <strong>{t.author}</strong>
                <span>{t.company}</span>
              </footer>
            </Reveal>
          ))}
        </div>

        <Reveal className="section-head" >
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title section-title-wide">Moonlight, Lumora, ROXCLUB, Sangtrash, and Pyncode AI</h2>
        </Reveal>
        <CaseStudyCards />
      </div>
    </section>
  )
}
