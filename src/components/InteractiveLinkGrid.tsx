import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './InteractiveLinkGrid.css'

export type InteractiveLink = {
  to: string
  label: string
  detail: string
}

export function InteractiveLinkGrid({ title, links }: { title: string; links: InteractiveLink[] }) {
  return (
    <section className="interactive-links">
      <h2>{title}</h2>
      <div className="interactive-link-grid">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="interactive-link-card glass-panel">
            <span className="interactive-link-top">
              <strong>{link.label}</strong>
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
            <span className="interactive-link-detail">{link.detail}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}