import type { VercelRequest, VercelResponse } from '@vercel/node'
import { fileInsert, useFileCrm } from './_lib/crm-fallback.js'
import { supabaseAnon } from './_lib/supabase.js'
import { geoFromRequest, readJson } from './_lib/request.js'

type Body = {
  name: string
  email: string
  phone?: string
  company?: string
  service?: string
  budget?: string
  timeline?: string
  details?: string
  source?: string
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

  if (!body.name?.trim() || !body.email?.trim()) {
    return res.status(400).json({ error: 'Name and email are required' })
  }

  const { country, city } = geoFromRequest(req)
  const row = {
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    phone: body.phone?.trim() || null,
    company: body.company?.trim() || null,
    service: body.service?.trim() || null,
    budget: body.budget?.trim() || null,
    timeline: body.timeline?.trim() || null,
    details: body.details?.trim() || null,
    source: body.source?.trim() || 'contact_form',
    country,
    city,
    status: 'new',
  }

  if (fileMode && !db) {
    const saved = fileInsert('leads', row)
    return res.status(201).json({ ok: true, id: saved.id })
  }

  const { data, error } = await db!.from('crm_leads').insert(row).select('id').single()

  if (error) return res.status(500).json({ error: error.message })
  return res.status(201).json({ ok: true, id: data.id })
}