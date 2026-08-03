import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const serverRoot = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(serverRoot, '..')

export const PORT = Number(process.env.PORT) || 3001
// 데이터는 프로젝트 루트의 data/ 에 둔다. Docker도 같은 위치(./data:/data)를 쓰므로
// 로컬 실행과 NAS 배포가 같은 경로 구조가 된다.
export const DATA_DIR = process.env.DATA_DIR || join(projectRoot, 'data')
export const PHOTOS_DIR = process.env.PHOTOS_DIR || join(DATA_DIR, 'photos')
export const DB_FILE = join(DATA_DIR, 'db.json')
export const DIST_DIR = join(serverRoot, '..', 'dist')
export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024
export const JSON_LIMIT = '2mb'
