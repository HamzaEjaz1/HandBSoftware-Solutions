import { Clock, Globe2, MapPin } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionBackdrop } from './SectionBackdrop'
import { CountryFlag, type CountryFlagId } from './CountryFlag'
import './GlobalPresence.css'
import './CountryFlag.css'

type Region = {
  id: CountryFlagId
  name: string
  hq?: boolean
}

const REGIONS: Region[] = [
  { id: 'usa', name: 'USA' },
  { id: 'uk', name: 'United Kingdom' },
  { id: 'pakistan', name: 'Pakistan', hq: true },
  { id: 'qatar', name: 'Qatar' },
  { id: 'saudi', name: 'Saudi Arabia' },
  { id: 'uae', name: 'UAE' },
  { id: 'australia', name: 'Australia' },
]

const STATS = [
  { icon: Globe2, value: '7', label: 'Countries' },
  { icon: MapPin, value: '4', label: 'Continents' },
  { icon: Clock, value: '24/7', label: 'Global support' },
]

export function GlobalPresence() {
  return (
    <section id="global" className="section global-section">
      <SectionBackdrop variant="orbit" />
      <div className="container">
        <Reveal className="global-head">
          <div className="global-head-copy">
            <p className="eyebrow">Global Presence</p>
            <h2 className="section-title section-title-wide">
              Website &amp; software development across Islamabad, Dubai, UAE, Qatar, Saudi &amp; USA
            </h2>
            <p className="section-lead">
              Headquartered at Swiss Center, D-12 Markaz, Islamabad, we build websites
              and software for Rawalpindi and Islamabad businesses, and for clients in
              Dubai, the UAE, Qatar, Saudi Arabia, the USA, the UK, and Australia.
            </p>
          </div>

          <div className="global-stats">
            {STATS.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="global-stat glass-panel">
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        <div className="flags-grid" role="list" aria-label="Countries we serve">
          {REGIONS.map((region, i) => (
            <Reveal
              key={region.id}
              delay={0.04 * i}
              className="flag-card glass-panel"
              role="listitem"
            >
              <CountryFlag id={region.id} title={region.name} />
              <span className="flag-card-name">{region.name}</span>
              {region.hq && <span className="flag-card-hq mono">HQ</span>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
