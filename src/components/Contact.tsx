import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from './Reveal'
import './Contact.css'

const WHATSAPP_NUMBER = '923439024736'

const services = [
  'Web Development',
  'App Development',
  'AI Agents & Automation',
  'Chatbot Development',
  'Digital Transformation',
  'UI/UX Design',
  'Staff Augmentation',
  'Remote Team Creation',
  'Construction Estimation',
  'Bill of Quantities (BOQ)',
  'Material Takeoff',
]

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const phone = String(data.get('phone') ?? '')
    const company = String(data.get('company') ?? '')
    const service = String(data.get('service') ?? '')
    const details = String(data.get('details') ?? '')

    const message = [
      'Hello H&B Software Solutions,',
      '',
      'I would like to discuss a project:',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
      `Service: ${service}`,
      '',
      'Project Details:',
      details,
    ]
      .filter(Boolean)
      .join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    setWhatsappUrl(url)

    window.setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer')
      setStatus('success')
    }, 500)
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let&apos;s Talk About Your Project</h2>
          <p className="section-lead">
            Tell us what you want to build, automate, or estimate. We&apos;ll respond
            with next steps.
          </p>

          <ul className="contact-info">
            <li>
              <Phone size={18} aria-hidden="true" />
              <div>
                <strong>Phone</strong>
                <a href="tel:+923439024736">+92 343 9024736</a>
              </div>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <div>
                <strong>Email</strong>
                <a href="mailto:handbsoftwaresolutions@gmail.com">
                  handbsoftwaresolutions@gmail.com
                </a>
              </div>
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              <div>
                <strong>Office</strong>
                <span>
                  Office Number 13, 3rd Floor, G-11 Markaz, Islamabad, Pakistan
                </span>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="contact-form-wrap">
          {status === 'success' ? (
            <div className="form-success" role="status">
              <CheckCircle2 size={42} />
              <h3>Opening WhatsApp</h3>
              <p>
                Your message is ready to send. If WhatsApp didn&apos;t open, tap the
                button below.
              </p>
              <a
                href={whatsappUrl || `https://wa.me/${WHATSAPP_NUMBER}`}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: '1rem' }}
              >
                Open WhatsApp
              </a>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <input id="name" name="name" required placeholder=" " />
                <label htmlFor="name">Name</label>
              </div>
              <div className="field">
                <input id="email" name="email" type="email" required placeholder=" " />
                <label htmlFor="email">Email</label>
              </div>
              <div className="field">
                <input id="phone" name="phone" type="tel" placeholder=" " />
                <label htmlFor="phone">Phone</label>
              </div>
              <div className="field">
                <input id="company" name="company" placeholder=" " />
                <label htmlFor="company">Company</label>
              </div>
              <div className="field">
                <select id="service" name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <label htmlFor="service" className="select-label">
                  Service Required
                </label>
              </div>
              <div className="field field-area">
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  required
                  placeholder=" "
                />
                <label htmlFor="details">Project Details</label>
              </div>
              <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <Loader2 className="spin" size={18} /> Opening WhatsApp...
                  </>
                ) : (
                  'Continue on WhatsApp →'
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
