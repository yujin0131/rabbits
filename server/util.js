import { randomUUID } from 'node:crypto'

export const newId = () => randomUUID().slice(0, 8)

const pad = (n) => String(n).padStart(2, '0')

export const ymd = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const today = () => ymd(new Date())

export const addDays = (key, days) => {
  const [y, m, d] = key.split('-').map(Number)
  return ymd(new Date(y, m - 1, d + days))
}

export const safeFolder = (name) =>
  String(name ?? '')
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}_-]/gu, '')
    .slice(0, 40)
