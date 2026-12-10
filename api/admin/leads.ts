import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireAdmin } from '../_lib/auth.js'
import { supabaseService } from '../_lib/supabase.js'
import { readJson } from '../_lib/request.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, PATCH, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') return res.status(204).end()

  const auth = requireAdmin(req)
  if (!auth.ok) return res.status(auth.status).json({ error: auth.error })

  const db = supabaseService()
  if (!db) return res.status(503).json({ error: 'CRM not configured' })

  if (req.method === 'GET') {
    const { data, error } = await db
      .from('crm_leads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500)

    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ leads: data ?? [] })
  }

  if (req.method === 'PATCH') {
    let body: { id?: string; status?: string; notes?: string }
    try {
      body = readJson(req)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' })
    }
    if (!body.id) return res.status(400).json({ error: 'id required' })

    const patch: Record<string, string> = {}
    if (body.status) patch.status = body.status
    if (body.notes !== undefined) patch.notes = body.notes

    const { error } = await db.from('crm_leads').update(patch).eq('id', body.id)
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ ok: true })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}