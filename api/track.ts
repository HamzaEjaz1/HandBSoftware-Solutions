import type { VercelRequest, VercelResponse } from '@vercel/node'
import { fileInsert, useFileCrm } from './_lib/crm-fallback.js'
import { supabaseAnon } from './_lib/supabase.js'
import { geoFromRequest, readJson } from './_lib/request.js'

type Body = {
  event_type: 'page_view' | 'click' | 'share'
  path?: string
  label?: string
  session_id?: string
  referrer?: string
  metadata?: Record<string, unknown>
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const db = supabaseAnon()
  const fileMode = useFileCrm()
  if (!db && !fileMode) return res.status(503).json({ error: 'CRM not configured' })

  let body: Body
  try {
    body = readJson<Body>(req)
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' })
  }

  if (!body.event_type || !['page_view', 'click', 'share'].includes(body.event_type)) {
    return res.status(400).json({ error: 'Invalid event_type' })
  }

  const { country, city } = geoFromRequest(req)
  const row = {
    event_type: body.event_type,
    path: body.path?.slice(0, 500) ?? null,
    label: body.label?.slice(0, 500) ?? null,
    session_id: body.session_id?.slice(0, 64) ?? null,
    referrer: body.referrer?.slice(0, 500) ?? null,
    country,
    city,
    metadata: body.metadata ?? {},
  }

  if (fileMode && !db) {
    fileInsert('events', row)
    return res.status(201).json({ ok: true })
  }

  const { error } = await db!.from('crm_events').insert(row)

  if (error) return res.status(500).json({ error: error.message })
  return res.status(201).json({ ok: true })
}