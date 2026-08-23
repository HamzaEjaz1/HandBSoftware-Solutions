import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSectionWhenReady } from '../lib/routes'

export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      scrollToSectionWhenReady(id)
      return
    }

    if (pathname === '/') return
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}
