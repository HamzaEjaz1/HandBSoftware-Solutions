import { ArrowUpRight, Phone } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { SITE } from '../data/site'
import { ROUTES } from '../lib/routes'

export function QuoteActions() {
  return (
    <div className="btn-row">
      <MagneticButton as="a" to={ROUTES.contact} className="btn btn-primary glow-btn">
        Get a free quote in 24 hours <ArrowUpRight size={18} />
      </MagneticButton>
      <MagneticButton
        as="a"
        href={`https://wa.me/${SITE.whatsapp}`}
        className="btn btn-ghost"
      >
        WhatsApp {SITE.phoneDisplay}
      </MagneticButton>
      <MagneticButton as="a" href={`tel:${SITE.phoneTel}`} className="btn btn-ghost">
        <Phone size={16} /> Book a call
      </MagneticButton>
    </div>
  )
}
