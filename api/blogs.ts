import type { VercelRequest, VercelResponse } from '@vercel/node'
import { supabaseAnon } from './_lib/supabase.js'
import { readJson } from './_lib/request.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()

  const slug = typeof req.query.slug === 'string' ? req.query.slug : undefined

  const db = supabaseAnon()
  const adminDb = supabaseService()

  if (req.method === 'GET') {
    if (!db) return res.status(503).json({ error: 'CRM not configured' })

    if (slug) {
      const { data, error } = await db
        .from('crm_blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle()

      if (error) return res.status(500).json({ error: error.message })
      if (!data) return res.status(404).json({ error: 'Not found' })
      return res.status(200).json({ post: mapPost(data) })
    }

    const { data, error } = await db
      .from('crm_blog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })

    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ posts: (data ?? []).map(mapPost) })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}

function mapPost(row: Record<string, unknown>) {
  const tags = row.tags as string[] | null
  const content = String(row.content ?? '')
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    author: row.author,
    authorRole: row.author_role,
    cover: row.cover,
    imageAlt: row.image_alt,
    tags: tags ?? [],
    location: row.location,
    content: content.includes('\n') ? content.split('\n').filter(Boolean) : [content],
    published: row.published,
    readTime: row.read_time,
    date: (row.created_at as string)?.slice(0, 10),
  }
}