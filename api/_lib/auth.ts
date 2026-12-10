import type { VercelRequest } from '@vercel/node'

export function requireAdmin(req: VercelRequest) {
  const expected = process.env.CRM_ADMIN_TOKEN
  if (!expected) return { ok: false as const, status: 503, error: 'CRM admin token not configured' }

  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : ''
  if (!token || token !== expected) {
    return { ok: false as const, status: 401, error: 'Unauthorized' }
  }
  return { ok: true as const }
}