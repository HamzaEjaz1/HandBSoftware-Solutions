import { useEffect, useState } from 'react'
import { fetchLeads, updateLead, type LeadRow } from './admin-api'

const STATUSES = ['new', 'contacted', 'qualified', 'won', 'lost'] as const

export function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([])
  const [error, setError] = useState('')

  const load = () => {
    fetchLeads()
      .then((r) => setLeads(r.leads))
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed'))
  }

  useEffect(load, [])

  const patchStatus = async (id: string, status: string) => {
    await updateLead(id, { status })
    load()
  }

  return (
    <>
      <header className="admin-header">
        <h1>Leads</h1>
      </header>
      {error && <p className="admin-error">{error}</p>}
      <div className="admin-panel admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Contact</th>
              <th>Project</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td>{new Date(lead.created_at).toLocaleString()}</td>
                <td>
                  <strong>{lead.name}</strong>
                  <br />
                  <a href={`mailto:${lead.email}`}>{lead.email}</a>
                  {lead.phone && (
                    <>
                      <br />
                      {lead.phone}
                    </>
                  )}
                </td>
                <td>
                  {lead.service && <div>{lead.service}</div>}
                  {lead.budget && <div className="mono">{lead.budget}</div>}
                  {lead.details && <p style={{ margin: '0.35rem 0 0', maxWidth: 280 }}>{lead.details}</p>}
                </td>
                <td>
                  {lead.country ?? '—'}
                  {lead.city ? ` · ${lead.city}` : ''}
                </td>
                <td>
                  <select
                    value={lead.status}
                    onChange={(e) => void patchStatus(lead.id, e.target.value)}
                    aria-label={`Status for ${lead.name}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && <p style={{ color: '#9aa3cf' }}>No leads yet. Connect Supabase and submit the contact form.</p>}
      </div>
    </>
  )
}