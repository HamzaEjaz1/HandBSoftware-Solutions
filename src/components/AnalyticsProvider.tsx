import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { CRM_ENABLED, trackEvent } from '../lib/crm'

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    if (!CRM_ENABLED) return
    const path = location.pathname + location.search
    trackEvent({ event_type: 'page_view', path })
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!CRM_ENABLED) return

    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const trackEl = target.closest('[data-track]')
      if (!trackEl) return
      const label = trackEl.getAttribute('data-track')
      if (!label) return
      trackEvent({
        event_type: 'click',
        label,
        path: window.location.pathname + window.location.search,
      })
    }

    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return children
}