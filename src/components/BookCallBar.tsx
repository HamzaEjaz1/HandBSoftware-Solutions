import { useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import './BookCallBar.css'

export function BookCallBar() {
  const { pathname } = useLocation()
  if (!pathname.startsWith('/case-studies')) return null
  const href = pathname === '/case-studies' ? '#studies-cta' : '#study-quote'

  return (
    <a className="book-call-bar" href={href}>
      <Phone size={16} aria-hidden="true" />
      Book a call
    </a>
  )
}
