import { Fragment, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { AnalyticsProvider } from './components/AnalyticsProvider'
import { MARKETS } from './data/markets'
import { HomePage, SiteShell } from './pages/HomePage'

const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
)
const BlogsPage = lazy(() => import('./pages/BlogsPage').then((m) => ({ default: m.BlogsPage })))
const BlogDetailPage = lazy(() =>
  import('./pages/BlogDetailPage').then((m) => ({ default: m.BlogDetailPage })),
)
const LocalPage = lazy(() => import('./pages/LocalPage').then((m) => ({ default: m.LocalPage })))
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })))
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })),
)
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })),
)
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const IndustriesIndexPage = lazy(() =>
  import('./pages/CoveragePages').then((m) => ({ default: m.IndustriesIndexPage })),
)
const IndustryHubPage = lazy(() =>
  import('./pages/CoveragePages').then((m) => ({ default: m.IndustryHubPage })),
)
const IndustryServicePage = lazy(() =>
  import('./pages/CoveragePages').then((m) => ({ default: m.IndustryServicePage })),
)
const MarketHubPage = lazy(() =>
  import('./pages/CoveragePages').then((m) => ({ default: m.MarketHubPage })),
)
const MarketIndustryPage = lazy(() =>
  import('./pages/CoveragePages').then((m) => ({ default: m.MarketIndustryPage })),
)
const MarketServicePage = lazy(() =>
  import('./pages/CoveragePages').then((m) => ({ default: m.MarketServicePage })),
)
const AdminApp = lazy(() => import('./admin/AdminApp').then((m) => ({ default: m.AdminApp })))

export function AppRoutes() {
  return (
    <Suspense fallback={null}>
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
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <AnalyticsProvider>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
          <Route
            path="*"
            element={
              <SiteShell>
                <AppRoutes />
              </SiteShell>
            }
          />
        </Routes>
      </AnalyticsProvider>
    </BrowserRouter>
  )
}