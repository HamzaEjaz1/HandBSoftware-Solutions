import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE } from '../data/site'
import { submitLead } from '../lib/crm'
import { Reveal } from './Reveal'
import { SectionBackdrop } from './SectionBackdrop'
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

const budgets = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000+',
  'Not sure yet',
]

const timelines = [
  'ASAP (1–4 weeks)',
  '1–3 months',
  '3–6 months',
  'Flexible / exploring',
]

type FormData = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  timeline: string
  details: string
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  timeline: '',
  details: '',
}

const steps = ['Your details', 'Project scope', 'Review & send']

function buildWhatsAppMessage(data: FormData) {
  return [
    'Hello H&B Software Solutions,',
    '',
    'I would like to discuss a project:',
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    data.company ? `Company: ${data.company}` : null,
    `Service: ${data.service}`,
    data.budget ? `Budget: ${data.budget}` : null,
    data.timeline ? `Timeline: ${data.timeline}` : null,
    '',
    'Project Details:',
    data.details,
  ]
    .filter(Boolean)
    .join('\n')
}

function completionPercent(data: FormData, step: number) {
  const fields = [
    data.name,
    data.email,
    data.service,
    data.details,
    data.budget,
    data.timeline,
  ]
  const filled = fields.filter(Boolean).length
  const base = (filled / fields.length) * 70
  const stepBonus = (step / 3) * 30
  return Math.min(100, Math.round(base + stepBonus))
}

export function Contact({ heading = 'h2' }: { heading?: 'h1' | 'h2' }) {
  const TitleTag = heading
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(initialForm)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const progress = useMemo(() => completionPercent(form, step), [form, step])
  const preview = useMemo(() => buildWhatsAppMessage(form), [form])

  const update = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const canGoNext =
    step === 0
      ? form.name.trim() && form.email.trim()
      : step === 1
        ? form.service && form.details.trim() && form.budget && form.timeline
        : true

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (step < 2) {
      if (canGoNext) setStep((s) => s + 1)
      return
    }

    setStatus('loading')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(preview)}`
    setWhatsappUrl(url)

    void submitLead({
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      company: form.company || undefined,
      service: form.service,
      budget: form.budget,
      timeline: form.timeline,
      details: form.details,
      source: 'contact_form',
    })

    window.setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer')
      setStatus('success')
    }, 600)
  }

  return (
    <section id="contact" className="section contact-section">
      <SectionBackdrop variant="network" />
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact Us</p>
          <TitleTag className="section-title section-title-wide">
            Let&apos;s build something exceptional together
          </TitleTag>
          <p className="section-lead">
            Share your vision and we&apos;ll respond within 24 hours with a clear plan,
            timeline, and next steps. Join 200+ clients worldwide who trust H&amp;B for
            AI, software, and construction technology.
          </p>

          <div className="contact-trust-stats">
            <div className="contact-trust-stat glass-panel">
              <strong>500+</strong>
              <span>Projects Completed</span>
            </div>
            <div className="contact-trust-stat glass-panel">
              <strong>200+</strong>
              <span>Global Clients</span>
            </div>
            <div className="contact-trust-stat glass-panel">
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>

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
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.address.line}
                </a>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="contact-form-wrap">
          {status === 'success' ? (
            <div className="form-success" role="status">
              <CheckCircle2 size={42} />
              <h3>Message ready on WhatsApp</h3>
              <p>
                Your project brief is prepared. If WhatsApp didn&apos;t open
                automatically, tap below to send it.
              </p>
              <a
                href={whatsappUrl || `https://wa.me/${WHATSAPP_NUMBER}`}
                className="btn btn-primary glow-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp
              </a>
            </div>
          ) : (
            <>
              <div className="contact-form-head">
                <div className="contact-form-head-top">
                  <Sparkles size={18} aria-hidden="true" />
                  <span className="mono">Quick project brief</span>
                </div>
                <div className="contact-progress" aria-hidden="true">
                  <div className="contact-progress-bar" style={{ width: `${progress}%` }} />
                </div>
                <p className="contact-progress-label">{progress}% complete</p>
              </div>

              <div className="contact-steps" role="tablist" aria-label="Form steps">
                {steps.map((label, index) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={step === index}
                    className={`contact-step${step === index ? ' is-active' : ''}${step > index ? ' is-done' : ''}`}
                    onClick={() => index < step && setStep(index)}
                  >
                    <span className="contact-step-num">{index + 1}</span>
                    <span className="contact-step-label">{label}</span>
                  </button>
                ))}
              </div>

              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step-0"
                      className="contact-step-panel"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="contact-panel-title">
                        <Users size={18} aria-hidden="true" /> Tell us about you
                      </h3>
                      <div className="field">
                        <input
                          id="name"
                          name="name"
                          required
                          placeholder=" "
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                        />
                        <label htmlFor="name">Full name *</label>
                      </div>
                      <div className="field">
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder=" "
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                        />
                        <label htmlFor="email">Email address *</label>
                      </div>
                      <div className="field">
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder=" "
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                        />
                        <label htmlFor="phone">Phone / WhatsApp</label>
                      </div>
                      <div className="field">
                        <input
                          id="company"
                          name="company"
                          placeholder=" "
                          value={form.company}
                          onChange={(e) => update('company', e.target.value)}
                        />
                        <label htmlFor="company">Company / Organization</label>
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      className="contact-step-panel"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="contact-panel-title">
                        <MessageSquare size={18} aria-hidden="true" /> What do you need?
                      </h3>
                      <p className="contact-chip-label">Select a service *</p>
                      <div className="contact-service-chips" role="group" aria-label="Service">
                        {services.map((service) => (
                          <button
                            key={service}
                            type="button"
                            className={`contact-chip${form.service === service ? ' is-selected' : ''}`}
                            aria-pressed={form.service === service}
                            onClick={() => update('service', service)}
                          >
                            {service}
                          </button>
                        ))}
                      </div>

                      <p className="contact-chip-label">Estimated budget *</p>
                      <div className="contact-option-row">
                        {budgets.map((budget) => (
                          <button
                            key={budget}
                            type="button"
                            className={`contact-option${form.budget === budget ? ' is-selected' : ''}`}
                            aria-pressed={form.budget === budget}
                            onClick={() => update('budget', budget)}
                          >
                            {budget}
                          </button>
                        ))}
                      </div>

                      <p className="contact-chip-label">Timeline *</p>
                      <div className="contact-option-row">
                        {timelines.map((timeline) => (
                          <button
                            key={timeline}
                            type="button"
                            className={`contact-option${form.timeline === timeline ? ' is-selected' : ''}`}
                            aria-pressed={form.timeline === timeline}
                            onClick={() => update('timeline', timeline)}
                          >
                            {timeline}
                          </button>
                        ))}
                      </div>

                      <div className="field field-area">
                        <textarea
                          id="details"
                          name="details"
                          rows={4}
                          required
                          placeholder=" "
                          value={form.details}
                          onChange={(e) => update('details', e.target.value)}
                        />
                        <label htmlFor="details">Project details *</label>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      className="contact-step-panel"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="contact-panel-title">Review your message</h3>
                      <div className="contact-preview glass-panel">
                        <p className="mono contact-preview-label">WhatsApp preview</p>
                        <pre>{preview}</pre>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="contact-form-actions">
                  {step > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost contact-back-btn"
                      onClick={() => setStep((s) => s - 1)}
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  )}
                  <button
                    type="submit"
                    className="btn btn-primary glow-btn contact-next-btn"
                    disabled={status === 'loading' || !canGoNext}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="spin" size={18} /> Opening WhatsApp...
                      </>
                    ) : step < 2 ? (
                      <>
                        Continue <ArrowRight size={16} />
                      </>
                    ) : (
                      'Send on WhatsApp →'
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
