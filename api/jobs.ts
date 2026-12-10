import type { VercelRequest, VercelResponse } from '@vercel/node'
import { supabaseAnon } from './_lib/supabase.js'
import { geoFromRequest, readJson } from './_lib/request.js'

type ApplicationBody = {
  job_id?: string
  job_title?: string
  name: string
  email: string
  phone?: string
  message?: string
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()

  const db = supabaseAnon()
  if (!db) return res.status(503).json({ error: 'CRM not configured' })

  if (req.method === 'GET') {
    const { data, error } = await db
      .from('crm_jobs')
      .select('id, title, level, summary, sort_order')
      .eq('active', true)
      .order('sort_order', { ascending: true })

    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ jobs: data ?? [] })
  }

  if (req.method === 'POST') {
    let body: ApplicationBody
    try {
      body = readJson<ApplicationBody>(req)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' })
    }

    if (!body.name?.trim() || !body.email?.trim()) {
      return res.status(400).json({ error: 'Name and email required' })
    }

    const { country } = geoFromRequest(req)
    const { error } = await db.from('crm_job_applications').insert({
      job_id: body.job_id || null,
      job_title: body.job_title?.trim() || null,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone?.trim() || null,
      message: body.message?.trim() || null,
      country,
    })

    if (error) return res.status(500).json({ error: error.message })
    return res.status(201).json({ ok: true })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}