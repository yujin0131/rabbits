import multer from 'multer'
import { mkdirSync } from 'node:fs'
import { extname, join } from 'node:path'
import { MAX_UPLOAD_BYTES, PHOTOS_DIR } from './config.js'
import { store } from './store.js'
import { newId, safeFolder } from './util.js'

function destinationFor(req) {
  const folder = safeFolder(req.body.folder) || store.folderFor(req.body.by)
  return folder ? join(PHOTOS_DIR, folder) : PHOTOS_DIR
}

export const upload = multer({
  storage: multer.diskStorage({
    destination: (req, _file, cb) => {
      const dir = destinationFor(req)
      mkdirSync(dir, { recursive: true })
      cb(null, dir)
    },
    filename: (_req, file, cb) => cb(null, `${newId()}${extname(file.originalname).toLowerCase() || '.jpg'}`),
  }),
  limits: { fileSize: MAX_UPLOAD_BYTES },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith('image/')),
})
