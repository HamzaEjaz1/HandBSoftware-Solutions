import { useEffect, useMemo, useState } from 'react'
import { Mail, MapPin } from 'lucide-react'
import { CAREERS_EMAIL, CAREERS_LOCATION, JOBS, type JobOpening } from '../data/jobs'
import { CRM_ENABLED } from '../lib/crm'
import { CareerApplyForm } from './CareerApplyForm'
import { Reveal } from './Reveal'
import './Careers.css'

type Props = {
  variant?: 'section' | 'page'
}

export function Careers({ variant = 'section' }: Props) {
  const TitleTag = variant === 'page' ? 'h1' : 'h2'
  const [remote, setRemote] = useState<JobOpening[]>([])

  useEffect(() => {
    if (!CRM_ENABLED) return
    fetch('/api/jobs')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { jobs?: { id: string; title: string; level: string; summary: string }[] } | null) => {
        if (!data?.jobs?.length) return
        setRemote(
          data.jobs.map((j) => ({
            id: j.id,
            title: j.title,
            level: j.level as JobOpening['level'],
            experience: `${j.level} · onsite`,
            summary: j.summary,
          })),
        )
      })
      .catch(() => undefined)
  }, [])

  const allJobs = useMemo(() => (remote.length ? remote : JOBS), [remote])
  const interns = allJobs.filter((job) => job.level === 'Internship')
  const experienced = allJobs.filter((job) => job.level === 'Experienced')

  return (
    <section
      id={variant === 'section' ? 'careers' : undefined}
      className={`section careers-section${variant === 'page' ? ' careers-page' : ''}`}
    >
      <div className="container">
        <Reveal>
          <p className="eyebrow">Hiring · Onsite D-12 Markaz</p>
          <TitleTag className="section-title section-title-wide">Open roles in Islamabad</TitleTag>
          <p className="section-lead">
            We are hiring interns and experienced people for onsite work at D-12 Markaz,
            Islamabad. Send your resume to {CAREERS_EMAIL}.
          </p>
          <p className="careers-location">
            <MapPin size={16} aria-hidden="true" />
            {CAREERS_LOCATION}
          </p>
        </Reveal>

        <JobGroup title="Internships" jobs={interns} />
        <JobGroup title="Experienced roles" jobs={experienced} />

        <Reveal className="careers-apply glass-panel">
          <Mail size={18} aria-hidden="true" />
          <div>
            <h2>How to apply</h2>
            <p>
              Email your resume to{' '}
              <a href={`mailto:${CAREERS_EMAIL}`}>{CAREERS_EMAIL}</a>. Mention the role
              title in the subject line. All roles are onsite at D-12 Markaz, Islamabad.
              The Business Developer role requires at least 2 years of experience.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function JobGroup({
  title,
  jobs,
}: {
  title: string
  jobs: typeof JOBS
}) {
  return (
    <div className="careers-group">
      <h3>{title}</h3>
      <div className="careers-grid">
        {jobs.map((job) => (
          <article key={job.id} className="glass-panel careers-card">
            <p className="mono careers-level">{job.experience}</p>
            <h3>{job.title}</h3>
            <p>{job.summary}</p>
            <a
              href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(job.title + ' application')}`}
              data-track={`careers-email-${job.id}`}
            >
              Send resume
            </a>
            <CareerApplyForm jobId={job.id.startsWith('bd-') ? undefined : job.id} jobTitle={job.title} />
          </article>
        ))}
      </div>
    </div>
  )
}
