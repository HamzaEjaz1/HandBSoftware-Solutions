import type { VercelRequest, VercelResponse } from '@vercel/node'
import { readJson } from '../_lib/request.js'

type Body = { password?: string }

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const password = process.env.CRM_ADMIN_PASSWORD
  const token = process.env.CRM_ADMIN_TOKEN
  if (!password || !token) {
    return res.status(503).json({ error: 'Admin login not configured on server' })
  }

  let body: Body
  try {
    body = readJson<Body>(req)
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' })
  }

  if (body.password !== password) {
    return res.status(401).json({ error: 'Invalid password' })
  }

  return res.status(200).json({ token, expiresIn: '24h' })
}