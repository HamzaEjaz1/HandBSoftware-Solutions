export function verifyAdminPassword(password: string) {
  const expected = process.env.CRM_ADMIN_PASSWORD
  const token = process.env.CRM_ADMIN_TOKEN

  if (!expected || !token) {
    return {
      ok: false as const,
      status: 503,
      error: 'Admin login not configured. Add CRM_ADMIN_PASSWORD and CRM_ADMIN_TOKEN in Vercel or .env.local.',
    }
  }

  if (password !== expected) {
    return { ok: false as const, status: 401, error: 'Invalid password' }
  }

  return { ok: true as const, status: 200, token, expiresIn: '24h' as const }
}