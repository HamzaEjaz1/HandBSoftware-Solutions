import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let service: SupabaseClient | null = null
let anon: SupabaseClient | null = null

export function supabaseService() {
  if (service) return service
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  service = createClient(url, key, { auth: { persistSession: false } })
  return service
}

export function supabaseAnon() {
  if (anon) return anon
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_ANON_KEY
  if (!url || !key) return null
  anon = createClient(url, key, { auth: { persistSession: false } })
  return anon
}

export function crmConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}