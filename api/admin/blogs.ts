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
    const { data, error } = await db.from('crm_blog_posts').select('*').order('updated_at', { ascending: false })
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ posts: data ?? [] })
  }

  if (req.method === 'POST') {
    let body: Record<string, unknown>
    try {
      body = readJson(req)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' })
    }
    const row = toRow(body)
    if (!row.slug || !row.title) return res.status(400).json({ error: 'slug and title required' })

    const { data, error } = await db.from('crm_blog_posts').insert(row).select('id').single()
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

    const row = toRow(body)
    row.updated_at = new Date().toISOString()
    delete (row as { slug?: string }).slug

    const { error } = await db.from('crm_blog_posts').update(row).eq('id', id)
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ ok: true })
  }

  if (req.method === 'DELETE') {
    const id = typeof req.query.id === 'string' ? req.query.id : ''
    if (!id) return res.status(400).json({ error: 'id query required' })
    const { error } = await db.from('crm_blog_posts').delete().eq('id', id)
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ ok: true })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}

function toRow(body: Record<string, unknown>) {
  const content = body.content
  const contentStr = Array.isArray(content) ? (content as string[]).join('\n') : String(content ?? '')

  return {
    slug: String(body.slug ?? '').trim(),
    title: String(body.title ?? '').trim(),
    excerpt: String(body.excerpt ?? '').trim(),
    author: String(body.author ?? 'H&B Team'),
    author_role: String(body.authorRole ?? body.author_role ?? 'Editor'),
    cover: String(body.cover ?? 'agents'),
    image_alt: body.imageAlt ?? body.image_alt ?? null,
    tags: (body.tags as string[]) ?? [],
    location: String(body.location ?? 'Islamabad, Pakistan'),
    content: contentStr,
    published: Boolean(body.published),
    read_time: String(body.readTime ?? body.read_time ?? '5 min read'),
  }
}