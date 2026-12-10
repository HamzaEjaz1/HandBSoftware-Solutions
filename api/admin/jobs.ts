import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireAdmin } from '../_lib/auth.js'
import { supabaseService } from '../_lib/supabase.js'
import { readJson } from '../_lib/request.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') return res.status(204).end()

  const auth = requireAdmin(req)
  if (!auth.ok) return res.status(auth.status).json({ error: auth.error })

  const db = supabaseService()
  if (!db) return res.status(503).json({ error: 'CRM not configured' })

  if (req.method === 'GET') {
    const { data: jobs, error: jErr } = await db
      .from('crm_jobs')
      .select('*')
      .order('sort_order', { ascending: true })
    if (jErr) return res.status(500).json({ error: jErr.message })

    const { data: applications, error: aErr } = await db
      .from('crm_job_applications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200)
    if (aErr) return res.status(500).json({ error: aErr.message })

    return res.status(200).json({ jobs: jobs ?? [], applications: applications ?? [] })
  }

  if (req.method === 'POST') {
    let body: Record<string, unknown>
    try {
      body = readJson(req)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' })
    }

    const { data, error } = await db
      .from('crm_jobs')
      .insert({
        title: String(body.title ?? '').trim(),
        level: String(body.level ?? 'Experienced'),
        summary: String(body.summary ?? '').trim(),
        active: body.active !== false,
        sort_order: Number(body.sort_order ?? 0),
      })
      .select('id')
      .single()

    if (error) return res.status(500).json({ error: error.message })
    return res.status(201).json({ ok: true, id: data.id })
  }

  if (req.method === 'PATCH') {
    let body: Record<string, unknown>
    try {
      body = readJson(req)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' })
    }
    const id = body.id as string | undefined
    if (!id) return res.status(400).json({ error: 'id required' })

    const patch: Record<string, unknown> = {}
    if (body.title !== undefined) patch.title = String(body.title).trim()
    if (body.level !== undefined) patch.level = body.level
    if (body.summary !== undefined) patch.summary = String(body.summary).trim()
    if (body.active !== undefined) patch.active = Boolean(body.active)
    if (body.sort_order !== undefined) patch.sort_order = Number(body.sort_order)

    const { error } = await db.from('crm_jobs').update(patch).eq('id', id)
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ ok: true })
  }

  if (req.method === 'DELETE') {
    const id = typeof req.query.id === 'string' ? req.query.id : ''
    if (!id) return res.status(400).json({ error: 'id required' })
    const { error } = await db.from('crm_jobs').delete().eq('id', id)
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ ok: true })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}