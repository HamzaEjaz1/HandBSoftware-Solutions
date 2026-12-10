import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'

export type FileCrmState = {
  leads: Record<string, unknown>[]
  events: Record<string, unknown>[]
  blog_posts: Record<string, unknown>[]
  blog_comments: Record<string, unknown>[]
  jobs: Record<string, unknown>[]
  job_applications: Record<string, unknown>[]
}

const DATA_DIR = path.join(process.cwd(), '.data')
const DATA_FILE = path.join(DATA_DIR, 'crm.json')

function defaultState(): FileCrmState {
  return {
    leads: [],
    events: [],
    blog_posts: [],
    blog_comments: [],
    jobs: [],
    job_applications: [],
  }
}

export function fileCrmEnabled() {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) return false
  return process.env.VERCEL !== '1' || process.env.CRM_FILE_STORE === '1'
}

export function readFileCrm(): FileCrmState {
  try {
    if (!fs.existsSync(DATA_FILE)) return defaultState()
    const raw = fs.readFileSync(DATA_FILE, 'utf8')
    return { ...defaultState(), ...JSON.parse(raw) }
  } catch {
    return defaultState()
  }
}

export function writeFileCrm(state: FileCrmState) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf8')
}

export function newId() {
  return randomUUID()
}