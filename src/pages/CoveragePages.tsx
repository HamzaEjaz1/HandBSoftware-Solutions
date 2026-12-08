import { useParams } from 'react-router-dom'
import { getCoveragePage } from '../content/loadCoverage'
import { NotFoundPage } from './NotFoundPage'
import { OfferPage } from './OfferPage'

function CoverageRoute({ path }: { path: string }) {
  const page = getCoveragePage(path)
  if (!page) return <NotFoundPage />
  return <OfferPage {...page} />
}

export function MarketHubPage({ marketSlug }: { marketSlug: string }) {
  return <CoverageRoute path={`/${marketSlug}`} />
}

export function MarketServicePage({ marketSlug }: { marketSlug: string }) {
  const { serviceSlug } = useParams<{ serviceSlug: string }>()
  return <CoverageRoute path={`/${marketSlug}/${serviceSlug ?? ''}`} />
}

export function MarketIndustryPage({ marketSlug }: { marketSlug: string }) {
  const { industrySlug } = useParams<{ industrySlug: string }>()
  return <CoverageRoute path={`/${marketSlug}/industries/${industrySlug ?? ''}`} />
}

export function IndustriesIndexPage() {
  return <CoverageRoute path="/industries" />
}

export function IndustryHubPage() {
  const { industrySlug } = useParams<{ industrySlug: string }>()
  return <CoverageRoute path={`/industries/${industrySlug ?? ''}`} />
}

export function IndustryServicePage() {
  const { industrySlug, serviceSlug } = useParams<{
    industrySlug: string
    serviceSlug: string
  }>()
  return <CoverageRoute path={`/industries/${industrySlug ?? ''}/${serviceSlug ?? ''}`} />
}
