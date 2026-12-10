/**
 * Local CRM API (used when `npm run dev` proxies /api here).
 * Loads .env.local and stores data in .data/crm.json when Supabase is not configured.
 */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

loadEnvFile(path.join(root, '.env.local'))
loadEnvFile(path.join(root, '.env'))

const PORT = Number(process.env.CRM_DEV_API_PORT || 3999)
const DATA_DIR = path.join(root, '.data')
const DATA_FILE = path.join(DATA_DIR, 'crm.json')

const server = http.createServer(async (req, res) => {
  setCors(res)
  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`)
  const pathname = url.pathname

  try {
    if (pathname === '/api/admin/login' && req.method === 'POST') {
      return sendJson(res, handleLogin(await readJson(req)))
    }

    if (pathname === '/api/track' && req.method === 'POST') {
      return sendJson(res, handleTrack(await readJson(req), req))
    }

    if (pathname === '/api/leads' && req.method === 'POST') {
      return sendJson(res, handleLead(await readJson(req), req))
    }

    if (pathname === '/api/comments' && req.method === 'GET') {
      return sendJson(res, handleGetComments(url.searchParams.get('slug')))
    }
    if (pathname === '/api/comments' && req.method === 'POST') {
      return sendJson(res, handlePostComment(await readJson(req)))
    }

    if (pathname === '/api/blogs' && req.method === 'GET') {
      return sendJson(res, handleGetBlogs(url.searchParams.get('slug')))
    }

    if (pathname === '/api/jobs' && req.method === 'GET') {
      return sendJson(res, handleGetJobs())
    }
    if (pathname === '/api/jobs' && req.method === 'POST') {
      return sendJson(res, handleJobApplication(await readJson(req), req))
    }

    if (pathname.startsWith('/api/admin/') && !authorize(req)) {
      return sendJson(res, { status: 401, body: { error: 'Unauthorized' } })
    }

    if (pathname === '/api/admin/analytics' && req.method === 'GET') {
      return sendJson(res, handleAnalytics(url.searchParams.get('days')))
    }
    if (pathname === '/api/admin/leads' && req.method === 'GET') {
      return sendJson(res, { status: 200, body: { leads: load().leads } })
    }
    if (pathname === '/api/admin/leads' && req.method === 'PATCH') {
      return sendJson(res, handlePatchLead(await readJson(req)))
    }
    if (pathname === '/api/admin/blogs' && req.method === 'GET') {
      return sendJson(res, { status: 200, body: { posts: load().blog_posts } })
    }
    if (pathname === '/api/admin/blogs' && req.method === 'POST') {
      return sendJson(res, handleCreateBlog(await readJson(req)))
    }
    if (pathname === '/api/admin/blogs' && req.method === 'PATCH') {
      return sendJson(res, handlePatchBlog(await readJson(req)))
    }
    if (pathname === '/api/admin/blogs' && req.method === 'DELETE') {
      return sendJson(res, handleDeleteBlog(url.searchParams.get('id')))
    }
    if (pathname === '/api/admin/comments' && req.method === 'GET') {
      return sendJson(res, handleAdminComments(url.searchParams.get('pending')))
    }
    if (pathname === '/api/admin/comments' && req.method === 'PATCH') {
      return sendJson(res, handleModerateComment(await readJson(req)))
    }
    if (pathname === '/api/admin/comments' && req.method === 'DELETE') {
      return sendJson(res, handleDeleteComment(url.searchParams.get('id')))
    }
    if (pathname === '/api/admin/jobs' && req.method === 'GET') {
      const db = load()
      return sendJson(res, { status: 200, body: { jobs: db.jobs, applications: db.job_applications } })
    }
    if (pathname === '/api/admin/jobs' && req.method === 'POST') {
      return sendJson(res, handleCreateJob(await readJson(req)))
    }
    if (pathname === '/api/admin/jobs' && req.method === 'PATCH') {
      return sendJson(res, handlePatchJob(await readJson(req)))
    }
    if (pathname === '/api/admin/jobs' && req.method === 'DELETE') {
      return sendJson(res, handleDeleteJob(url.searchParams.get('id')))
    }

    sendJson(res, { status: 404, body: { error: 'Not found' } })
  } catch (e) {
    sendJson(res, { status: 500, body: { error: e instanceof Error ? e.message : 'Server error' } })
  }
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[crm-dev-api] http://127.0.0.1:${PORT} (auth: ${Boolean(process.env.CRM_ADMIN_PASSWORD)})`)
})

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return
  const text = fs.readFileSync(filePath, 'utf8')
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const i = trimmed.indexOf('=')
    if (i === -1) continue
    const key = trimmed.slice(0, i).trim()
    let val = trimmed.slice(i + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = val
  }
}

function defaultDb() {
  return {
    leads: [],
    events: [],
    blog_posts: [],
    blog_comments: [],
    jobs: [],
    job_applications: [],
  }
}

function load() {
  try {
    if (!fs.existsSync(DATA_FILE)) return defaultDb()
    return { ...defaultDb(), ...JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) }
  } catch {
    return defaultDb()
  }
}

function save(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8')
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let buf = ''
    req.on('data', (c) => (buf += c))
    req.on('end', () => {
      try {
        resolve(buf ? JSON.parse(buf) : {})
      } catch {
        reject(new Error('Invalid JSON'))
      }
    })
    req.on('error', reject)
  })
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

function sendJson(res, { status, body }) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(body ?? {}))
}

function handleLogin(body) {
  const expected = process.env.CRM_ADMIN_PASSWORD
  const token = process.env.CRM_ADMIN_TOKEN
  if (!expected || !token) {
    return {
      status: 503,
      body: {
        error:
          'Admin login not configured. Add CRM_ADMIN_PASSWORD and CRM_ADMIN_TOKEN to .env.local, then restart npm run dev.',
      },
    }
  }
  if (body.password !== expected) {
    return { status: 401, body: { error: 'Invalid password' } }
  }
  return { status: 200, body: { token, expiresIn: '24h' } }
}

function authorize(req) {
  const expected = process.env.CRM_ADMIN_TOKEN
  if (!expected) return false
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  return token === expected
}

function geo(req) {
  return { country: req.headers['x-vercel-ip-country'] || 'Local', city: null }
}

function handleTrack(body, req) {
  const db = load()
  db.events.push({
    id: randomUUID(),
    created_at: new Date().toISOString(),
    event_type: body.event_type,
    path: body.path || null,
    label: body.label || null,
    country: geo(req).country,
    city: null,
    referrer: body.referrer || null,
    session_id: body.session_id || null,
    metadata: body.metadata || {},
  })
  save(db)
  return { status: 201, body: { ok: true } }
}

function handleLead(body, req) {
  if (!body.name || !body.email) return { status: 400, body: { error: 'Name and email are required' } }
  const db = load()
  const row = {
    id: randomUUID(),
    created_at: new Date().toISOString(),
    status: 'new',
    ...geo(req),
    ...body,
  }
  db.leads.unshift(row)
  save(db)
  return { status: 201, body: { ok: true, id: row.id } }
}

function handleGetComments(slug) {
  if (!slug) return { status: 400, body: { error: 'slug required' } }
  const db = load()
  const comments = db.blog_comments
    .filter((c) => c.post_slug === slug && c.approved)
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
  return { status: 200, body: { comments } }
}

function handlePostComment(body) {
  if (!body.post_slug || !body.author_name || !body.body) {
    return { status: 400, body: { error: 'post_slug, author_name, and body required' } }
  }
  const db = load()
  const row = {
    id: randomUUID(),
    created_at: new Date().toISOString(),
    post_slug: body.post_slug,
    author_name: body.author_name,
    body: body.body,
    approved: false,
  }
  db.blog_comments.push(row)
  save(db)
  return { status: 201, body: { ok: true, id: row.id, message: 'Thanks! Your comment is pending review.' } }
}

function mapBlog(row) {
  const content = String(row.content ?? '')
  return {
    ...row,
    authorRole: row.author_role,
    imageAlt: row.image_alt,
    readTime: row.read_time,
    content: content.includes('\n') ? content.split('\n').filter(Boolean) : [content],
    date: String(row.created_at || '').slice(0, 10),
  }
}

function handleGetBlogs(slug) {
  const db = load()
  const published = db.blog_posts.filter((p) => p.published)
  if (slug) {
    const post = published.find((p) => p.slug === slug)
    if (!post) return { status: 404, body: { error: 'Not found' } }
    return { status: 200, body: { post: mapBlog(post) } }
  }
  return { status: 200, body: { posts: published.map(mapBlog) } }
}

function handleGetJobs() {
  const db = load()
  const jobs = db.jobs.filter((j) => j.active).sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
  return { status: 200, body: { jobs } }
}

function handleJobApplication(body, req) {
  if (!body.name || !body.email) return { status: 400, body: { error: 'Name and email required' } }
  const db = load()
  db.job_applications.unshift({
    id: randomUUID(),
    created_at: new Date().toISOString(),
    country: geo(req).country,
    ...body,
  })
  save(db)
  return { status: 201, body: { ok: true } }
}

function handleAnalytics(daysParam) {
  const days = Math.min(90, Math.max(7, Number(daysParam) || 30))
  const since = Date.now() - days * 86400000
  const db = load()
  const events = db.events.filter((e) => new Date(e.created_at).getTime() >= since)
  const leads = db.leads.filter((l) => new Date(l.created_at).getTime() >= since)

  const byCountry = {}
  const byPath = {}
  const clickLabels = {}
  const byDay = {}

  for (const e of events) {
    const c = e.country || 'Unknown'
    byCountry[c] = (byCountry[c] || 0) + 1
    if (e.event_type === 'page_view' && e.path) byPath[e.path] = (byPath[e.path] || 0) + 1
    if (e.event_type === 'click' && e.label) clickLabels[e.label] = (clickLabels[e.label] || 0) + 1
    const day = String(e.created_at).slice(0, 10)
    if (!byDay[day]) byDay[day] = { views: 0, clicks: 0 }
    if (e.event_type === 'page_view') byDay[day].views++
    if (e.event_type === 'click') byDay[day].clicks++
  }

  return {
    status: 200,
    body: {
      summary: {
        days,
        pageViews: events.filter((e) => e.event_type === 'page_view').length,
        clicks: events.filter((e) => e.event_type === 'click').length,
        shares: events.filter((e) => e.event_type === 'share').length,
        leads: leads.length,
        uniqueCountries: Object.keys(byCountry).length,
      },
      topCountries: Object.entries(byCountry)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 15)
        .map(([country, count]) => ({ country, count })),
      topPages: Object.entries(byPath)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([path, count]) => ({ path, count })),
      topClicks: Object.entries(clickLabels)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([label, count]) => ({ label, count })),
      daily: Object.entries(byDay)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, v]) => ({ date, ...v })),
      leadsByStatus: countBy(leads, 'status'),
    },
  }
}

function countBy(rows, key) {
  const out = {}
  for (const r of rows) {
    const k = String(r[key] ?? 'unknown')
    out[k] = (out[k] || 0) + 1
  }
  return out
}

function handlePatchLead(body) {
  if (!body.id) return { status: 400, body: { error: 'id required' } }
  const db = load()
  const lead = db.leads.find((l) => l.id === body.id)
  if (!lead) return { status: 404, body: { error: 'Not found' } }
  if (body.status) lead.status = body.status
  if (body.notes !== undefined) lead.notes = body.notes
  save(db)
  return { status: 200, body: { ok: true } }
}

function handleCreateBlog(body) {
  if (!body.slug || !body.title) return { status: 400, body: { error: 'slug and title required' } }
  const db = load()
  const now = new Date().toISOString()
  const row = {
    id: randomUUID(),
    created_at: now,
    updated_at: now,
    slug: body.slug,
    title: body.title,
    excerpt: body.excerpt || '',
    author: body.author || 'H&B Team',
    author_role: body.authorRole || body.author_role || 'Editor',
    cover: body.cover || 'agents',
    image_alt: body.imageAlt || null,
    tags: body.tags || [],
    location: body.location || 'Islamabad, Pakistan',
    content: Array.isArray(body.content) ? body.content.join('\n') : body.content || '',
    published: Boolean(body.published),
    read_time: body.readTime || '5 min read',
  }
  db.blog_posts.unshift(row)
  save(db)
  return { status: 201, body: { ok: true, id: row.id } }
}

function handlePatchBlog(body) {
  if (!body.id) return { status: 400, body: { error: 'id required' } }
  const db = load()
  const post = db.blog_posts.find((p) => p.id === body.id)
  if (!post) return { status: 404, body: { error: 'Not found' } }
  Object.assign(post, {
    title: body.title ?? post.title,
    excerpt: body.excerpt ?? post.excerpt,
    content: Array.isArray(body.content) ? body.content.join('\n') : body.content ?? post.content,
    published: body.published ?? post.published,
    updated_at: new Date().toISOString(),
  })
  save(db)
  return { status: 200, body: { ok: true } }
}

function handleDeleteBlog(id) {
  if (!id) return { status: 400, body: { error: 'id required' } }
  const db = load()
  db.blog_posts = db.blog_posts.filter((p) => p.id !== id)
  save(db)
  return { status: 200, body: { ok: true } }
}

function handleAdminComments(pending) {
  const db = load()
  let list = [...db.blog_comments].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
  if (pending === '1') list = list.filter((c) => !c.approved)
  return { status: 200, body: { comments: list.slice(0, 300) } }
}

function handleModerateComment(body) {
  const db = load()
  const c = db.blog_comments.find((x) => x.id === body.id)
  if (!c) return { status: 404, body: { error: 'Not found' } }
  c.approved = Boolean(body.approved)
  save(db)
  return { status: 200, body: { ok: true } }
}

function handleDeleteComment(id) {
  if (!id) return { status: 400, body: { error: 'id required' } }
  const db = load()
  db.blog_comments = db.blog_comments.filter((c) => c.id !== id)
  save(db)
  return { status: 200, body: { ok: true } }
}

function handleCreateJob(body) {
  const db = load()
  const row = {
    id: randomUUID(),
    created_at: new Date().toISOString(),
    title: body.title,
    level: body.level || 'Experienced',
    summary: body.summary || '',
    active: body.active !== false,
    sort_order: Number(body.sort_order || 0),
  }
  db.jobs.push(row)
  save(db)
  return { status: 201, body: { ok: true, id: row.id } }
}

function handlePatchJob(body) {
  const db = load()
  const job = db.jobs.find((j) => j.id === body.id)
  if (!job) return { status: 404, body: { error: 'Not found' } }
  Object.assign(job, body)
  save(db)
  return { status: 200, body: { ok: true } }
}

function handleDeleteJob(id) {
  if (!id) return { status: 400, body: { error: 'id required' } }
  const db = load()
  db.jobs = db.jobs.filter((j) => j.id !== id)
  save(db)
  return { status: 200, body: { ok: true } }
}