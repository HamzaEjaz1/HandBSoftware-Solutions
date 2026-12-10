import { useEffect, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, type To } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Phone, X } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import {
  ROUTES,
  scrollToSection,
  sectionIdFromTo,
  type HomeSectionId,
} from '../lib/routes'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Header.css'

type NavItem =
  | { kind: 'section'; to: To; label: string; id: HomeSectionId; index: string }
  | { kind: 'page'; to: string; label: string; index: string; prefix?: boolean }

const links: NavItem[] = [
  { kind: 'section', to: ROUTES.homeSections.home, label: 'Home', id: 'home', index: '01' },
  { kind: 'page', to: ROUTES.caseStudies, label: 'Work', index: '02', prefix: true },
  { kind: 'section', to: ROUTES.homeSections.services, label: 'Services', id: 'services', index: '03' },
  { kind: 'section', to: ROUTES.homeSections.why, label: 'Why Us', id: 'why', index: '04' },
  { kind: 'page', to: ROUTES.blogs, label: 'Blog', index: '05', prefix: true },
  { kind: 'page', to: ROUTES.careers, label: 'Careers', index: '06', prefix: true },
  { kind: 'section', to: ROUTES.homeSections.contact, label: 'Contact', id: 'contact', index: '07' },
]

function isNavActive(item: NavItem, pathname: string, hash: string) {
  if (item.kind === 'page') {
    return item.prefix
      ? pathname === item.to || pathname.startsWith(`${item.to}/`)
      : pathname === item.to
  }
  const sectionId = sectionIdFromTo(item.to)
  if (!sectionId) return pathname === item.to
  if (pathname !== '/') return false
  const current = (hash || '#home').replace(/^#/, '')
  return sectionId === current
}

function navKey(item: NavItem) {
  return item.kind === 'section' ? item.id : item.to
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const location = useLocation()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1080) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const motionEase = reduced ? 'linear' : ([0.22, 1, 0.36, 1] as const)

  const handleNavClick = (item: NavItem) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (item.kind === 'section') {
      const targetHash = `#${item.id}`
      if (location.pathname === '/' && location.hash === targetHash) {
        event.preventDefault()
        scrollToSection(item.id)
      }
    }
    setOpen(false)
  }

  const mobileMenu = mounted
    ? createPortal(
        <AnimatePresence>
          {open && (
            <>
              <motion.button
                type="button"
                className="mobile-backdrop"
                aria-label="Close menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.35, ease: motionEase }}
                onClick={() => setOpen(false)}
              />

              <motion.div
                id="mobile-nav"
                className="mobile-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Site navigation"
                initial={{ opacity: 0, y: reduced ? 0 : -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -12 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: motionEase }}
              >
                <div className="mobile-drawer-head">
                  <p className="mobile-drawer-eyebrow mono">Navigation</p>
                  <button
                    type="button"
                    className="mobile-close"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                  >
                    <X size={22} />
                  </button>
                </div>

                <nav className="mobile-drawer-nav" aria-label="Mobile">
                  {links.map((link, i) => {
                    const active = isNavActive(link, location.pathname, location.hash)
                    return (
                      <motion.div
                        key={navKey(link)}
                        initial={{ opacity: 0, x: reduced ? 0 : 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: reduced ? 0 : 0.05 + i * 0.05,
                          duration: reduced ? 0 : 0.45,
                          ease: motionEase,
                        }}
                      >
                        <Link
                          to={link.kind === 'section' ? link.to : link.to}
                          className={`mobile-nav-link${active ? ' is-active' : ''}`}
                          onClick={handleNavClick(link)}
                        >
                          <span className="mobile-nav-index mono">{link.index}</span>
                          <span className="mobile-nav-label">{link.label}</span>
                          <ArrowUpRight size={20} className="mobile-nav-arrow" aria-hidden="true" />
                        </Link>
                      </motion.div>
                    )
                  })}
                </nav>

                <motion.div
                  className="mobile-drawer-foot"
                  initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduced ? 0 : 0.28,
                    duration: reduced ? 0 : 0.45,
                    ease: motionEase,
                  }}
                >
                  <p className="mobile-drawer-note">
                    Ready to build something exceptional?
                  </p>
                  <Link
                    to={ROUTES.homeSections.contact}
                    className="btn btn-primary glow-btn mobile-drawer-cta"
                    onClick={handleNavClick({ kind: 'section', to: ROUTES.homeSections.contact, label: 'Contact', id: 'contact', index: '06' })}
                  >
                    Book a Call <ArrowUpRight size={18} />
                  </Link>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )
    : null

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu-open' : ''}`}
      >
        <div className="header-shell">
          <div className="container header-inner">
            <Link to={ROUTES.home} className="brand" aria-label="H&B Software Solutions home">
              <span className="brand-mark">
                <img
                  src="/logo-128.webp"
                  alt="H&B Software Solutions logo"
                  className="brand-logo"
                  width={128}
                  height={128}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </span>
              <span className="brand-copy">
                <span className="brand-text">H&amp;B</span>
                <span className="brand-sub mono">Software Solutions</span>
              </span>
            </Link>

            <nav className="desktop-nav" aria-label="Primary">
              <div className="nav-pill">
                {links.map((link) => {
                  const active = isNavActive(link, location.pathname, location.hash)
                  return (
                    <Link
                      key={navKey(link)}
                      to={link.kind === 'section' ? link.to : link.to}
                      className={`nav-link${active ? ' is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={handleNavClick(link)}
                    >
                      <span className="nav-link-label">{link.label}</span>
                      {active && <span className="nav-link-glow" aria-hidden="true" />}
                    </Link>
                  )
                })}
              </div>
            </nav>

            <div className="header-actions">
              <MagneticButton
                as="a"
                to={ROUTES.homeSections.contact}
                className="btn btn-primary header-cta"
              >
                <Phone size={16} aria-hidden="true" />
                <span>Book a Call</span>
                <ArrowUpRight size={16} className="header-cta-arrow" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                to={ROUTES.homeSections.contact}
                className="btn btn-primary header-cta-compact"
                aria-label="Book a call"
              >
                <Phone size={18} aria-hidden="true" />
              </MagneticButton>

              <button
                type="button"
                className={`menu-toggle${open ? ' is-open' : ''}`}
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="menu-toggle-lines" aria-hidden="true">
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenu}
    </>
  )
}
