import { useEffect, useMemo, useState } from 'react'
import { fetchAnalytics } from './admin-api'

export function AdminAnalyticsPage() {
  const [days, setDays] = useState(30)
  const [data, setData] = useState<Awaited<ReturnType<typeof fetchAnalytics>> | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchAnalytics(days)
      .then(setData)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed'))
      .finally(() => setLoading(false))
  }, [days])

  const maxViews = useMemo(
    () => Math.max(1, ...(data?.daily.map((d) => d.views) ?? [1])),
    [data],
  )

  const s = data?.summary

  return (
    <>
      <header className="admin-header">
        <div>
          <h1>Analytics</h1>
          <p style={{ color: '#9aa3cf', margin: 0 }}>Page views, clicks, shares, and visitor geography</p>
        </div>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ maxWidth: 140 }}>
          <option value={7}>7 days</option>
          <option value={30}>30 days</option>
          <option value={90}>90 days</option>
        </select>
      </header>

      {error && <p className="admin-error">{error}</p>}
      {loading && <p style={{ color: '#9aa3cf' }}>Loading…</p>}

      {s && (
        <div className="admin-cards">
          <div className="admin-card">
            <strong>{s.pageViews}</strong>
            <span>Page views</span>
          </div>
          <div className="admin-card">
            <strong>{s.clicks}</strong>
            <span>Clicks</span>
          </div>
          <div className="admin-card">
            <strong>{s.shares}</strong>
            <span>Shares</span>
          </div>
          <div className="admin-card">
            <strong>{s.uniqueCountries}</strong>
            <span>Countries</span>
          </div>
        </div>
      )}

      {data && data.daily.length > 0 && (
        <section className="admin-panel">
          <h2 style={{ marginTop: 0, fontSize: '1rem' }}>Daily page views</h2>
          <div className="admin-bar">
            {data.daily.map((d) => (
              <div key={d.date} className="admin-bar-col" title={`${d.date}: ${d.views} views`}>
                <div
                  className="admin-bar-fill"
                  style={{ height: `${Math.round((d.views / maxViews) * 100)}%` }}
                />
                <span>{d.date.slice(5)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {data && (
        <>
          <TablePanel title="Top countries" rows={data.topCountries.map((c) => [c.country, String(c.count)])} />
          <TablePanel title="Top pages" rows={data.topPages.map((p) => [p.path, String(p.count)])} />
          <TablePanel
            title="Top clicks (data-track)"
            rows={data.topClicks.map((c) => [c.label, String(c.count)])}
          />
        </>
      )}
    </>
  )
}

function TablePanel({ title, rows }: { title: string; rows: [string, string][] }) {
  if (rows.length === 0) return null
  return (
    <section className="admin-panel">
      <h2 style={{ marginTop: 0, fontSize: '1rem' }}>{title}</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <tbody>
            {rows.map(([a, b]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}