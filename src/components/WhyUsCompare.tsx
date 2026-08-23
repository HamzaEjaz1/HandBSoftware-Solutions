import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'
import { SectionBackdrop } from './SectionBackdrop'
import './WhyUsCompare.css'

const oldWay = [
  'Manual processes & spreadsheet chaos',
  'Slow development cycles (6-12 months)',
  'Generic off-the-shelf tools',
  'Reactive support & firefighting',
  'Siloed teams & communication gaps',
]

const aiWay = [
  'AI agents automating repetitive workflows',
  'Rapid MVP delivery in weeks, not months',
  'Custom solutions built for your domain',
  'Proactive monitoring & intelligent alerts',
  'Integrated teams with end-to-end ownership',
]

export function WhyUsCompare() {
  const [active, setActive] = useState<'old' | 'ai'>('ai')

  return (
    <section id="why" className="section why-compare">
      <SectionBackdrop variant="grid" />
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Why H&amp;B</p>
          <h2 className="section-title section-title-wide">
            The AI-first approach changes everything
          </h2>
          <p className="section-lead">
            We don&apos;t just add AI as a feature. We re-engineer how your business
            operates from the ground up.
          </p>
        </Reveal>

        <div className="compare-toggle" role="tablist" aria-label="Comparison mode">
          <button
            type="button"
            role="tab"
            aria-selected={active === 'old'}
            className={active === 'old' ? 'active old' : ''}
            onClick={() => setActive('old')}
          >
            The Old Way
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === 'ai'}
            className={active === 'ai' ? 'active ai' : ''}
            onClick={() => setActive('ai')}
          >
            The AI Way
          </button>
        </div>

        <div className="compare-grid">
          <Reveal
            className={`compare-panel glass-panel old-panel ${active === 'old' ? 'is-active' : 'is-dim'}`}
          >
            <h3>
              <X size={20} aria-hidden="true" />
              The Old Way
            </h3>
            <ul>
              {oldWay.map((item) => (
                <li key={item}>
                  <X size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.1}
            className={`compare-panel glass-panel ai-panel ${active === 'ai' ? 'is-active' : 'is-dim'}`}
          >
            <h3>
              <Check size={20} aria-hidden="true" />
              The AI Way
            </h3>
            <ul>
              {aiWay.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
