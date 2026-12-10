import { useState, type FormEvent } from 'react'
import { CRM_ENABLED } from '../lib/crm'
import './CareerApplyForm.css'

type Props = {
  jobId?: string
  jobTitle: string
}

export function CareerApplyForm({ jobId, jobTitle }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!CRM_ENABLED) {
      setStatus('error')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job_id: jobId, job_title: jobTitle, name, email, phone, message }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('done')
      setName('')
      setEmail('')
      setPhone('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  if (!CRM_ENABLED) return null

  return (
    <form className="career-apply-form" onSubmit={(e) => void onSubmit(e)}>
      <p className="career-apply-title">Quick apply (saved to H&amp;B CRM)</p>
      <div className="career-apply-grid">
        <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="tel" placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <textarea
        placeholder="Short note + link to resume if hosted online"
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Submit application'}
      </button>
      {status === 'done' && (
        <p className="career-apply-success" role="status">
          Received — our team will follow up by email.
        </p>
      )}
      {status === 'error' && (
        <p className="career-apply-error" role="alert">
          Could not submit. Please email your resume instead.
        </p>
      )}
    </form>
  )
}