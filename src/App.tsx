import { Fragment } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { MARKETS } from './data/markets'
import { HomePage, SiteShell } from './pages/HomePage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { BlogsPage } from './pages/BlogsPage'
import { BlogDetailPage } from './pages/BlogDetailPage'
import { LocalPage } from './pages/LocalPage'
import { CareersPage } from './pages/CareersPage'
import { CaseStudiesPage } from './pages/CaseStudiesPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import {
  IndustriesIndexPage,
  IndustryHubPage,
  IndustryServicePage,
  MarketHubPage,
  MarketIndustryPage,
  MarketServicePage,
} from './pages/CoveragePages'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'

export function AppRoutes() {
  return (
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="/software-company-d12-markaz-islamabad" element={<LocalPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="/industries" element={<IndustriesIndexPage />} />
          <Route path="/industries/:industrySlug" element={<IndustryHubPage />} />
          <Route path="/industries/:industrySlug/:serviceSlug" element={<IndustryServicePage />} />
          {MARKETS.map((market) => (
            <Fragment key={market.slug}>
              <Route path={`/${market.slug}`} element={<MarketHubPage marketSlug={market.slug} />} />
              <Route
                path={`/${market.slug}/industries/:industrySlug`}
                element={<MarketIndustryPage marketSlug={market.slug} />}
              />
              <Route
                path={`/${market.slug}/:serviceSlug`}
                element={<MarketServicePage marketSlug={market.slug} />}
              />
            </Fragment>
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <SiteShell>
        <AppRoutes />
      </SiteShell>
    </BrowserRouter>
  )
}
