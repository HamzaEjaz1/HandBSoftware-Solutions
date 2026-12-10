/** Local dev uses file CRM via server/crm-dev-server.mjs; production uses Supabase when configured. */
export const CRM_ENABLED = import.meta.env.DEV || Boolean(import.meta.env.VITE_SUPABASE_URL)

const SESSION_KEY = 'hb_crm_session'

export function getCrmSessionId(): string {
  if (typeof sessionStorage === 'undefined') return 'ssr'
  let sid = sessionStorage.getItem(SESSION_KEY)
  if (!sid) {
    sid =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `s-${Date.now()}`
    sessionStorage.setItem(SESSION_KEY, sid)
  }
  return sid
}

export type TrackPayload = {
  event_type: 'page_view' | 'click' | 'share'
  path?: string
  label?: string
  metadata?: Record<string, unknown>
}

export async function trackEvent(payload: TrackPayload) {
  if (!CRM_ENABLED) return
  try {
    await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        session_id: getCrmSessionId(),
        referrer: typeof document !== 'undefined' ? document.referrer || undefined : undefined,
      }),
      keepalive: true,
    })
  } catch {
    /* analytics should not break UX */
  }
}

export type LeadPayload = {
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

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  if (!CRM_ENABLED) return { ok: false, error: 'CRM not configured' }
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = (await res.json().catch(() => ({}))) as { error?: string }
    if (!res.ok) return { ok: false, error: data.error ?? 'Failed to save lead' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'Network error' }
  }
}

export type ApiComment = {
  id: string
  created_at: string
  author_name: string
  body: string
}

export async function fetchApprovedComments(slug: string): Promise<ApiComment[]> {
  if (!CRM_ENABLED) return []
  try {
    const res = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`)
    if (!res.ok) return []
    const data = (await res.json()) as { comments?: ApiComment[] }
    return data.comments ?? []
  } catch {
    return []
  }
}

export async function postComment(slug: string, author_name: string, body: string) {
  if (!CRM_ENABLED) {
    return { ok: false as const, message: 'Comments are not available yet.' }
  }
  const res = await fetch('/api/comments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ post_slug: slug, author_name, body }),
  })
  const data = (await res.json().catch(() => ({}))) as { message?: string; error?: string }
  if (!res.ok) return { ok: false as const, message: data.error ?? 'Could not post comment' }
  return { ok: true as const, message: data.message ?? 'Comment submitted.' }
}