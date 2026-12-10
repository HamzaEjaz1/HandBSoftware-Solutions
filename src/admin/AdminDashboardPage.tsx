import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchAnalytics } from './admin-api'

export function AdminDashboardPage() {
  const [summary, setSummary] = useState<Awaited<ReturnType<typeof fetchAnalytics>> | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAnalytics(30)
      .then(setSummary)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
  }, [])

  const s = summary?.summary

  return (
    <>
      <header className="admin-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: '#9aa3cf', margin: 0 }}>Last 30 days — visitor countries, clicks, leads</p>
        </div>
        <Link to="/admin/analytics" className="admin-btn">
          Full analytics
        </Link>
      </header>

      {error && <p className="admin-error">{error}</p>}

      {s && (
        <div className="admin-cards">
          <StatCard label="Page views" value={s.pageViews} />
          <StatCard label="Clicks tracked" value={s.clicks} />
          <StatCard label="Social shares" value={s.shares} />
          <StatCard label="New leads" value={s.leads} />
          <StatCard label="Countries" value={s.uniqueCountries} />
        </div>
      )}

      {summary && (
        <div className="admin-panel">
          <h2 style={{ marginTop: 0, fontSize: '1rem' }}>Top visitor countries</h2>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: '#c5ccec' }}>
            {summary.topCountries.slice(0, 8).map((c) => (
              <li key={c.country}>
                {c.country}: {c.count}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="admin-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}