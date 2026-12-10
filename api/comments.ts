import type { VercelRequest, VercelResponse } from '@vercel/node'
import { supabaseAnon } from './_lib/supabase.js'
import { readJson } from './_lib/request.js'

type PostBody = {
  post_slug: string
  author_name: string
  body: string
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()

  const db = supabaseAnon()
  if (!db) return res.status(503).json({ error: 'CRM not configured' })

  if (req.method === 'GET') {
    const slug = typeof req.query.slug === 'string' ? req.query.slug : ''
    if (!slug) return res.status(400).json({ error: 'slug required' })

    const { data, error } = await db
      .from('crm_blog_comments')
      .select('id, created_at, author_name, body')
      .eq('post_slug', slug)
      .eq('approved', true)
      .order('created_at', { ascending: true })

    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ comments: data ?? [] })
  }

  if (req.method === 'POST') {
    let body: PostBody
    try {
      body = readJson<PostBody>(req)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' })
    }

    if (!body.post_slug?.trim() || !body.author_name?.trim() || !body.body?.trim()) {
      return res.status(400).json({ error: 'post_slug, author_name, and body required' })
    }

    if (body.body.length > 5000) {
      return res.status(400).json({ error: 'Comment too long' })
    }

    const { data, error } = await db
      .from('crm_blog_comments')
      .insert({
        post_slug: body.post_slug.trim(),
        author_name: body.author_name.trim().slice(0, 120),
        body: body.body.trim(),
        approved: false,
      })
      .select('id')
      .single()

    if (error) return res.status(500).json({ error: error.message })
    return res.status(201).json({
      ok: true,
      id: data.id,
      message: 'Thanks! Your comment is pending review.',
    })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}