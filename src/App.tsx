import { Fragment } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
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

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <SiteShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}
