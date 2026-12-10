import type { VercelRequest, VercelResponse } from '@vercel/node'
import { verifyAdminPassword } from '../_lib/login-core.js'
import { readJson } from '../_lib/request.js'

type Body = { password?: string }

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  let body: Body
  try {
    body = readJson<Body>(req)
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' })
  }

  const result = verifyAdminPassword(String(body.password ?? ''))
  if (!result.ok) return res.status(result.status).json({ error: result.error })

  return res.status(200).json({ token: result.token, expiresIn: result.expiresIn })
}