import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireAdmin } from '../_lib/auth.js'
import { supabaseService } from '../_lib/supabase.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') return res.status(204).end()

  const auth = requireAdmin(req)
  if (!auth.ok) return res.status(auth.status).json({ error: auth.error })

  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  const db = supabaseService()
  if (!db) return res.status(503).json({ error: 'CRM not configured' })

  const days = Math.min(90, Math.max(7, Number(req.query.days) || 30))
  const since = new Date()
  since.setDate(since.getDate() - days)
  const sinceIso = since.toISOString()

  const [eventsRes, leadsRes] = await Promise.all([
    db.from('crm_events').select('event_type, path, label, country, created_at').gte('created_at', sinceIso),
    db.from('crm_leads').select('id, created_at, status, country').gte('created_at', sinceIso),
  ])

  if (eventsRes.error) return res.status(500).json({ error: eventsRes.error.message })
  if (leadsRes.error) return res.status(500).json({ error: leadsRes.error.message })

  const events = eventsRes.data ?? []
  const leads = leadsRes.data ?? []

  const pageViews = events.filter((e) => e.event_type === 'page_view').length
  const clicks = events.filter((e) => e.event_type === 'click').length
  const shares = events.filter((e) => e.event_type === 'share').length

  const byCountry: Record<string, number> = {}
  const byPath: Record<string, number> = {}
  const clickLabels: Record<string, number> = {}
  const byDay: Record<string, { views: number; clicks: number }> = {}

  for (const e of events) {
    const c = e.country || 'Unknown'
    byCountry[c] = (byCountry[c] || 0) + 1

    if (e.event_type === 'page_view' && e.path) {
      byPath[e.path] = (byPath[e.path] || 0) + 1
    }
    if (e.event_type === 'click' && e.label) {
      clickLabels[e.label] = (clickLabels[e.label] || 0) + 1
    }

    const day = (e.created_at as string).slice(0, 10)
    if (!byDay[day]) byDay[day] = { views: 0, clicks: 0 }
    if (e.event_type === 'page_view') byDay[day].views++
    if (e.event_type === 'click') byDay[day].clicks++
  }

  const topCountries = Object.entries(byCountry)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([country, count]) => ({ country, count }))

  const topPages = Object.entries(byPath)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([path, count]) => ({ path, count }))

  const topClicks = Object.entries(clickLabels)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([label, count]) => ({ label, count }))

  const daily = Object.entries(byDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => ({ date, ...v }))

  return res.status(200).json({
    summary: {
      days,
      pageViews,
      clicks,
      shares,
      leads: leads.length,
      uniqueCountries: Object.keys(byCountry).length,
    },
    topCountries,
    topPages,
    topClicks,
    daily,
    leadsByStatus: countBy(leads, 'status'),
  })
}

function countBy<T extends Record<string, unknown>>(rows: T[], key: keyof T) {
  const out: Record<string, number> = {}
  for (const r of rows) {
    const k = String(r[key] ?? 'unknown')
    out[k] = (out[k] || 0) + 1
  }
  return out
}