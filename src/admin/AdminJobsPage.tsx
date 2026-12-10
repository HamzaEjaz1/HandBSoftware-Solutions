import { useEffect, useState } from 'react'
import { deleteJob, fetchAdminJobs, saveJob, type ApplicationRow, type JobRow } from './admin-api'

export function AdminJobsPage() {
  const [jobs, setJobs] = useState<JobRow[]>([])
  const [applications, setApplications] = useState<ApplicationRow[]>([])
  const [draft, setDraft] = useState({
    title: '',
    level: 'Experienced' as 'Internship' | 'Experienced',
    summary: '',
    active: true,
    sort_order: 0,
  })
  const [error, setError] = useState('')

  const load = () => {
    fetchAdminJobs()
      .then((r) => {
        setJobs(r.jobs)
        setApplications(r.applications)
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed'))
  }

  useEffect(load, [])

  const addJob = async () => {
    await saveJob(draft)
    setDraft({ title: '', level: 'Experienced', summary: '', active: true, sort_order: 0 })
    load()
  }

  return (
    <>
      <header className="admin-header">
        <h1>Careers</h1>
      </header>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel admin-form">
        <h2 style={{ marginTop: 0, fontSize: '1rem' }}>Add role</h2>
        <label>
          Title
          <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </label>
        <label>
          Level
          <select
            value={draft.level}
            onChange={(e) => setDraft({ ...draft, level: e.target.value as typeof draft.level })}
          >
            <option value="Internship">Internship</option>
            <option value="Experienced">Experienced</option>
          </select>
        </label>
        <label>
          Summary
          <textarea value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
        </label>
        <button type="button" className="admin-btn" onClick={() => void addJob()}>
          Add job
        </button>
      </div>

      <div className="admin-panel">
        <h2 style={{ marginTop: 0, fontSize: '1rem' }}>Open roles (CRM)</h2>
        <table className="admin-table">
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id}>
                <td>
                  <strong>{j.title}</strong> · {j.level}
                  <p style={{ margin: '0.25rem 0 0' }}>{j.summary}</p>
                </td>
                <td>
                  <button type="button" className="admin-btn danger" onClick={() => void deleteJob(j.id).then(load)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-panel">
        <h2 style={{ marginTop: 0, fontSize: '1rem' }}>Applications</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Role</th>
              <th>Applicant</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((a) => (
              <tr key={a.id}>
                <td>{new Date(a.created_at).toLocaleString()}</td>
                <td>{a.job_title ?? '—'}</td>
                <td>
                  {a.name} · <a href={`mailto:${a.email}`}>{a.email}</a>
                  {a.message && <p style={{ margin: '0.25rem 0 0' }}>{a.message}</p>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}