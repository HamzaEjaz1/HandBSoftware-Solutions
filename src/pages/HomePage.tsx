import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ShaderBackground } from '../components/ShaderBackground'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { ClientSuccess } from '../components/ClientSuccess'
import { ServicesBento } from '../components/ServicesBento'
import { LandingServicesStrip } from '../components/LandingServicesStrip'
import { WhyUsCompare } from '../components/WhyUsCompare'
import { GlobalPresence } from '../components/GlobalPresence'
import { Construction } from '../components/Construction'
import { DaughterCompanies } from '../components/DaughterCompanies'
import { BlogsSection } from '../components/BlogsSection'
import { CTA } from '../components/CTA'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { ROUTES } from '../lib/routes'

export function HomePage() {
  return (
    <>
      <Hero />
      <ClientSuccess />
      <ServicesBento />
      <LandingServicesStrip />
      <WhyUsCompare />
      <GlobalPresence />
      <Construction />
      <DaughterCompanies />
      <BlogsSection />
      <CTA />
      <Contact />
    </>
  )
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Link className="skip-link" to={ROUTES.homeSections.home}>
        Skip to content
      </Link>
      <ShaderBackground />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
