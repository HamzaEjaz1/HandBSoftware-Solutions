import { fileCrmEnabled, newId, readFileCrm, writeFileCrm } from './file-crm.js'

export function useFileCrm() {
  return fileCrmEnabled()
}

export function fileInsert(
  table: keyof ReturnType<typeof readFileCrm>,
  row: Record<string, unknown>,
) {
  const db = readFileCrm()
  const list = db[table] as Record<string, unknown>[]
  list.unshift({ id: newId(), created_at: new Date().toISOString(), ...row })
  ;(db[table] as Record<string, unknown>[]) = list
  writeFileCrm(db)
  return list[0]
}

export function fileSelect(
  table: keyof ReturnType<typeof readFileCrm>,
  filter?: (row: Record<string, unknown>) => boolean,
) {
  const db = readFileCrm()
  const list = db[table] as Record<string, unknown>[]
  return filter ? list.filter(filter) : [...list]
}

export function fileUpdate(
  table: keyof ReturnType<typeof readFileCrm>,
  id: string,
  patch: Record<string, unknown>,
) {
  const db = readFileCrm()
  const list = db[table] as Record<string, unknown>[]
  const row = list.find((r) => r.id === id)
  if (!row) return null
  Object.assign(row, patch)
  writeFileCrm(db)
  return row
}

export function fileDelete(table: keyof ReturnType<typeof readFileCrm>, id: string) {
  const db = readFileCrm()
  ;(db[table] as Record<string, unknown>[]) = (db[table] as Record<string, unknown>[]).filter(
    (r) => r.id !== id,
  )
  writeFileCrm(db)
}