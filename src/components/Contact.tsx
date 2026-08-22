import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from './Reveal'
import './Contact.css'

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

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    window.setTimeout(() => setStatus('success'), 1200)
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let&apos;s Talk About Your Project</h2>
          <p className="section-lead">
            Tell us what you want to build, automate, or estimate — we&apos;ll respond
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
              <h3>Message sent</h3>
              <p>Thanks for reaching out. Our team will get back to you shortly.</p>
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
                    <Loader2 className="spin" size={18} /> Sending...
                  </>
                ) : (
                  'Send Message →'
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
