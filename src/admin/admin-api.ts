const TOKEN_KEY = 'hb_admin_token'

export function getAdminToken() {
  return sessionStorage.getItem(TOKEN_KEY)
}

export function setAdminToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token)
}

export function clearAdminToken() {
  sessionStorage.removeItem(TOKEN_KEY)
}

async function adminFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getAdminToken()
  const res = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  })
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error((data as { error?: string }).error ?? res.statusText)
  return data
}

async function parseJsonResponse(res: Response) {
  const text = await res.text()
  if (!text.trim()) {
    throw new Error(
      'CRM API returned an empty response. Run npm run dev (with local API) or deploy with Vercel env vars.',
    )
  }
  try {
    return JSON.parse(text) as Record<string, unknown>
  } catch {
    throw new Error('CRM API returned invalid JSON. Check that /api routes are running.')
  }
}

export async function adminLogin(password: string) {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
  const data = (await parseJsonResponse(res)) as { token?: string; error?: string }
  if (!res.ok || !data.token) throw new Error(data.error ?? 'Login failed')
  setAdminToken(data.token)
}

export function fetchAnalytics(days = 30) {
  return adminFetch<{
    summary: {
      days: number
      pageViews: number
      clicks: number
      shares: number
      leads: number
      uniqueCountries: number
    }
    topCountries: { country: string; count: number }[]
    topPages: { path: string; count: number }[]
    topClicks: { label: string; count: number }[]
    daily: { date: string; views: number; clicks: number }[]
    leadsByStatus: Record<string, number>
  }>(`/api/admin/analytics?days=${days}`)
}

export function fetchLeads() {
  return adminFetch<{ leads: LeadRow[] }>('/api/admin/leads')
}

export function updateLead(id: string, patch: { status?: string; notes?: string }) {
  return adminFetch('/api/admin/leads', { method: 'PATCH', body: JSON.stringify({ id, ...patch }) })
}

export function fetchAdminBlogs() {
  return adminFetch<{ posts: BlogRow[] }>('/api/admin/blogs')
}

export function saveBlog(post: Partial<BlogRow> & { slug: string; title: string }) {
  if (post.id) {
    return adminFetch('/api/admin/blogs', { method: 'PATCH', body: JSON.stringify(post) })
  }
  return adminFetch('/api/admin/blogs', { method: 'POST', body: JSON.stringify(post) })
}

export function deleteBlog(id: string) {
  return adminFetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export function fetchAdminComments(pendingOnly = false) {
  return adminFetch<{ comments: CommentRow[] }>(
    `/api/admin/comments${pendingOnly ? '?pending=1' : ''}`,
  )
}

export function moderateComment(id: string, approved: boolean) {
  return adminFetch('/api/admin/comments', {
    method: 'PATCH',
    body: JSON.stringify({ id, approved }),
  })
}

export function deleteComment(id: string) {
  return adminFetch(`/api/admin/comments?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export function fetchAdminJobs() {
  return adminFetch<{ jobs: JobRow[]; applications: ApplicationRow[] }>('/api/admin/jobs')
}

export function saveJob(job: Partial<JobRow> & { title: string; summary: string; level: string }) {
  if (job.id) {
    return adminFetch('/api/admin/jobs', { method: 'PATCH', body: JSON.stringify(job) })
  }
  return adminFetch('/api/admin/jobs', {
    method: 'POST',
    body: JSON.stringify(job),
  })
}

export function deleteJob(id: string) {
  return adminFetch(`/api/admin/jobs?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export type LeadRow = {
  id: string
  created_at: string
  name: string
  email: string
  phone: string | null
  company: string | null
  service: string | null
  budget: string | null
  timeline: string | null
  details: string | null
  source: string | null
  status: string
  country: string | null
  city: string | null
  notes: string | null
}

export type BlogRow = {
  id: string
  slug: string
  title: string
  excerpt: string
  author: string
  author_role: string
  cover: string
  image_alt: string | null
  tags: string[]
  location: string
  content: string
  published: boolean
  read_time: string
  created_at: string
  updated_at: string
}

export type CommentRow = {
  id: string
  created_at: string
  post_slug: string
  author_name: string
  body: string
  approved: boolean
}

export type JobRow = {
  id: string
  title: string
  level: string
  summary: string
  active: boolean
  sort_order: number
}

export type ApplicationRow = {
  id: string
  created_at: string
  job_title: string | null
  name: string
  email: string
  phone: string | null
  message: string | null
  country: string | null
}