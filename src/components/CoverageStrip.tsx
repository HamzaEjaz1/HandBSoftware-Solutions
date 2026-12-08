import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { INDUSTRIES } from '../data/industries'
import { MARKETS } from '../data/markets'
import { Reveal } from './Reveal'
import './CoverageStrip.css'

export function CoverageStrip() {
  return (
    <section id="markets" className="section coverage-section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">UAE · US · UK · GCC · Australia · Remote</p>
          <h2 className="section-title section-title-wide">
            Remote services for every market and industry
          </h2>
          <p className="section-lead">
            Each market has a page for every service and every industry. The same
            services are available fully remotely.
          </p>
        </Reveal>

        <div className="coverage-grid">
          {MARKETS.map((market) => (
            <Link key={market.slug} to={`/${market.slug}`} className="glass-panel coverage-card">
              <strong>{market.name}</strong>
              <span>{market.eyebrow}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <Link to="/industries" className="glass-panel coverage-card">
            <strong>All industries</strong>
            <span>{INDUSTRIES.length} industries, every service</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
