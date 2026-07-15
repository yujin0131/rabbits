import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const serverRoot = dirname(fileURLToPath(import.meta.url))

export const PORT = Number(process.env.PORT) || 3001
export const DATA_DIR = process.env.DATA_DIR || join(serverRoot, 'data')
export const PHOTOS_DIR = process.env.PHOTOS_DIR || join(DATA_DIR, 'photos')
export const DB_FILE = join(DATA_DIR, 'db.json')
export const DIST_DIR = join(serverRoot, '..', 'dist')
export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024
export const JSON_LIMIT = '2mb'
