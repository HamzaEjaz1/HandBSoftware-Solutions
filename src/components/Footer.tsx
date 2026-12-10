import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronUp,
  Globe2,
  Layers,
  Link2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { Link, type To } from 'react-router-dom'
import { MARKETS } from '../data/markets'
import { SERVICES } from '../data/services'
import { SITE, SOCIAL_LINKS } from '../data/site'
import { ROUTES } from '../lib/routes'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Footer.css'

export const socialLinks = SOCIAL_LINKS

function SocialIcon({ type }: { type: (typeof socialLinks)[number]['icon'] }) {
  if (type === 'whatsapp') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
        <path d="M12.04 2C6.5 2 2.02 6.48 2.02 12.02c0 1.77.46 3.45 1.27 4.91L2 22l5.21-1.37a9.96 9.96 0 0 0 4.83 1.23h.01c5.54 0 10.02-4.48 10.02-10.02C22.07 6.48 17.58 2 12.04 2zm0 18.28h-.01a8.27 8.27 0 0 1-4.21-1.15l-.3-.18-3.09.81.83-3.01-.2-.31a8.27 8.27 0 0 1-1.27-4.42c0-4.57 3.72-8.28 8.29-8.28 4.57 0 8.28 3.71 8.28 8.28 0 4.57-3.71 8.26-8.28 8.26z" />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.52V24H.24V8.25zM8.34 8.25h4.33v2.14h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.02 5.42 6.94V24h-4.52v-7.75c0-1.85-.03-4.22-2.57-4.22-2.57 0-2.96 2-2.96 4.08V24H8.34V8.25z" />
      </svg>
    )
  }

  if (type === 'facebook') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.68 0H1.32A1.32 1.32 0 0 0 0 1.32v21.36A1.32 1.32 0 0 0 1.32 24h11.5v-9.29H9.69v-3.62h3.13V8.41c0-3.1 1.89-4.79 4.66-4.79 1.33 0 2.47.1 2.8.14v3.24h-1.92c-1.5 0-1.8.72-1.8 1.76v2.31h3.6l-.47 3.62h-3.13V24h6.13A1.32 1.32 0 0 0 24 22.68V1.32A1.32 1.32 0 0 0 22.68 0z" />
      </svg>
    )
  }

  if (type === 'instagram') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0-2.16C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0z" />
        <path d="M12 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 12 8a4 4 0 0 1 0 8zM18.41 5.59a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
      </svg>
    )
  }

  if (type === 'youtube') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.52V8.48L15.82 12l-6.07 3.52z" />
      </svg>
    )
  }

  if (type === 'tiktok') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.76 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3 6.34 6.34 0 0 0 9.5 21.64a6.34 6.34 0 0 0 6.34-6.34V8.77a8.2 8.2 0 0 0 4.79 1.52V6.86a4.85 4.85 0 0 1-.1-.17z" />
      </svg>
    )
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
    </svg>
  )
}

const exploreLinks = [
  { to: ROUTES.homeSections.home, label: 'Home' },
  { to: ROUTES.caseStudies, label: 'Work' },
  { to: ROUTES.homeSections.services, label: 'Services' },
  { to: ROUTES.homeSections.why, label: 'Why Us' },
  { to: ROUTES.homeSections.global, label: 'Global Presence' },
  { to: ROUTES.homeSections.construction, label: 'Construction' },
  { to: ROUTES.blogs, label: 'Blog' },
  { to: ROUTES.careers, label: 'Careers' },
  { to: ROUTES.industries, label: 'Industries' },
  { to: ROUTES.local, label: 'D-12 Markaz' },
  { to: ROUTES.contact, label: 'Contact' },
]

const marketLinks = MARKETS.map((market) => ({
  to: `/${market.slug}`,
  label: market.name,
  detail: market.eyebrow,
}))

function FooterLink({ to, label }: { to: To; label: string }) {
  return (
    <li>
      <Link to={to} className="footer-link-row">
        <span>{label}</span>
        <ArrowUpRight size={14} className="footer-link-arrow" aria-hidden="true" />
      </Link>
    </li>
  )
}

function FooterPanel({
  id,
  title,
  icon,
  open,
  onToggle,
  children,
}: {
  id: string
  title: string
  icon: React.ReactNode
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <section className={`footer-panel glass-panel${open ? ' is-open' : ''}`}>
      <button
        type="button"
        id={`${id}-head`}
        className="footer-panel-head"
        aria-expanded={open}
        aria-controls={`${id}-body`}
        onClick={onToggle}
      >
        <span className="footer-panel-title">
          {icon}
          {title}
        </span>
        <ChevronDown size={18} className="footer-panel-chevron" aria-hidden="true" />
      </button>
      <div id={`${id}-body`} className="footer-panel-body" hidden={!open}>
        {children}
      </div>
    </section>
  )
}

export function Footer() {
  const reduced = usePrefersReducedMotion()
  const [linksTab, setLinksTab] = useState<'explore' | 'markets'>('explore')
  const [panels, setPanels] = useState({ links: true, services: false, contact: false })

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 900px)')
    const sync = () => {
      if (wide.matches) setPanels({ links: true, services: true, contact: true })
      else setPanels({ links: true, services: false, contact: false })
    }
    sync()
    wide.addEventListener('change', sync)
    return () => wide.removeEventListener('change', sync)
  }, [])

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  const togglePanel = (key: keyof typeof panels) => {
    if (window.matchMedia('(min-width: 900px)').matches) return
    setPanels((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <footer className="site-footer">
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee-track">
          {[...Array(4)].map((_, i) => (
            <span key={i}>
              Let&apos;s build the future · H&amp;B Software Solutions · Build. Automate. Scale. ·{' '}
            </span>
          ))}
        </div>
      </div>

      <div className="container footer-cta glass-panel">
        <div className="footer-cta-copy">
          <p className="eyebrow">Islamabad studio · global delivery</p>
          <p className="footer-cta-title">Get a free quote in 24 hours</p>
          <p className="footer-cta-lead">
            Tell us what you are building. We reply with the next step — no spam.
          </p>
        </div>
        <div className="footer-cta-actions">
          <Link to={ROUTES.homeSections.contact} className="btn btn-primary glow-btn">
            Start a project <ArrowUpRight size={18} />
          </Link>
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            className="btn btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp the studio
          </a>
          <a href={`tel:${SITE.phoneTel}`} className="btn btn-ghost footer-cta-phone">
            <Phone size={16} /> {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to={ROUTES.home} className="footer-brand">
            <img
              src="/logo-128.webp"
              alt=""
              width={128}
              height={128}
              loading="lazy"
              decoding="async"
            />
            <span className="sr-only">H&amp;B Software Solutions home</span>
          </Link>
          <p className="footer-tagline mono">// Build. Automate. Scale.</p>
          <address className="footer-desc">
            <strong>{SITE.name}</strong>
            <br />
            {SITE.legalName}
            <br />
            Office 256, 2nd Floor, Swiss Center, D-12 Markaz
            <br />
            Islamabad 44000, Pakistan
          </address>
          <ul className="footer-social" aria-label="Social profiles">
            {socialLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="footer-social-btn"
                  target="_blank"
                  rel="me noopener noreferrer"
                >
                  <SocialIcon type={item.icon} />
                  <span className="footer-social-tip" aria-hidden="true">
                    {item.label}
                  </span>
                  <span className="sr-only">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterPanel
          id="footer-links"
          title="Links"
          icon={<Link2 size={16} aria-hidden="true" />}
          open={panels.links}
          onToggle={() => togglePanel('links')}
        >
          <div className="footer-link-tabs" role="tablist" aria-label="Footer link groups">
            <button
              type="button"
              role="tab"
              aria-selected={linksTab === 'explore'}
              className={linksTab === 'explore' ? 'is-active' : undefined}
              onClick={() => setLinksTab('explore')}
            >
              Explore
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={linksTab === 'markets'}
              className={linksTab === 'markets' ? 'is-active' : undefined}
              onClick={() => setLinksTab('markets')}
            >
              <Globe2 size={14} aria-hidden="true" /> Markets
            </button>
          </div>
          {linksTab === 'explore' ? (
            <ul role="tabpanel" className="footer-link-list">
              {exploreLinks.map((l) => (
                <FooterLink key={l.label} to={l.to} label={l.label} />
              ))}
            </ul>
          ) : (
            <ul role="tabpanel" className="footer-link-list footer-market-list">
              {marketLinks.map((m) => (
                <li key={m.to}>
                  <Link to={m.to} className="footer-link-row footer-market-row">
                    <span>
                      <strong>{m.label}</strong>
                      <small>{m.detail}</small>
                    </span>
                    <ArrowUpRight size={14} className="footer-link-arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </FooterPanel>

        <FooterPanel
          id="footer-services"
          title="Services"
          icon={<Layers size={16} aria-hidden="true" />}
          open={panels.services}
          onToggle={() => togglePanel('services')}
        >
          <ul className="footer-link-list">
            {SERVICES.map((s) => (
              <FooterLink key={s.id} to={ROUTES.service(s.slug)} label={s.title} />
            ))}
            <FooterLink to={ROUTES.homeSections.services} label="View all services" />
          </ul>
        </FooterPanel>

        <FooterPanel
          id="footer-contact"
          title="Contact"
          icon={<Building2 size={16} aria-hidden="true" />}
          open={panels.contact}
          onToggle={() => togglePanel('contact')}
        >
          <div className="footer-contact">
            <a href={`tel:${SITE.phoneTel}`} className="footer-contact-item glass-panel">
              <Phone size={16} aria-hidden="true" />
              <span>
                <strong>Call</strong>
                {SITE.phoneDisplay}
              </span>
            </a>
            <a href={`mailto:${SITE.email}`} className="footer-contact-item glass-panel">
              <Mail size={16} aria-hidden="true" />
              <span>
                <strong>Email</strong>
                {SITE.email}
              </span>
            </a>
            <a
              href={SITE.mapsUrl}
              className="footer-contact-item glass-panel"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={16} aria-hidden="true" />
              <span>
                <strong>Office map</strong>
                {SITE.address.line}
              </span>
            </a>
          </div>
        </FooterPanel>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 H&amp;B Software Solutions. All rights reserved.</span>
          <button type="button" className="footer-top-btn" onClick={scrollTop}>
            <ChevronUp size={16} aria-hidden="true" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}