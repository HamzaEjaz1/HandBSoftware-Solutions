import { useEffect, type ReactNode } from 'react'
import { ShaderBackground } from '../components/ShaderBackground'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { ClientSuccess } from '../components/ClientSuccess'
import { ServicesBento } from '../components/ServicesBento'
import { WhyUsCompare } from '../components/WhyUsCompare'
import { GlobalPresence } from '../components/GlobalPresence'
import { Construction } from '../components/Construction'
import { CTA } from '../components/CTA'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

function scrollToHash() {
  const hash = window.location.hash
  if (!hash) return
  window.requestAnimationFrame(() => {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  })
}

export function HomePage() {
  useEffect(() => {
    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    return () => window.removeEventListener('hashchange', scrollToHash)
  }, [])

  return (
    <>
      <Hero />
      <ClientSuccess />
      <ServicesBento />
      <WhyUsCompare />
      <GlobalPresence />
      <Construction />
      <CTA />
      <Contact />
    </>
  )
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="/">
        Skip to content
      </a>
      <ShaderBackground />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
