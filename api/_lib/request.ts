import type { VercelRequest } from '@vercel/node'

export function geoFromRequest(req: VercelRequest) {
  const country =
    (req.headers['x-vercel-ip-country'] as string | undefined) ||
    (req.headers['cf-ipcountry'] as string | undefined) ||
    null
  const city = (req.headers['x-vercel-ip-city'] as string | undefined) || null
  return { country, city }
}

export function readJson<T>(req: VercelRequest): T {
  if (typeof req.body === 'string') return JSON.parse(req.body) as T
  return req.body as T
}