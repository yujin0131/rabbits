import { Router } from 'express'
import { relative, sep } from 'node:path'
import { store } from './store.js'
import { upload } from './upload.js'
import { PHOTOS_DIR } from './config.js'
import { ApiError } from './errors.js'

export const api = Router()

const relPath = (file) => relative(PHOTOS_DIR, file.path).split(sep).join('/')

api.get('/state', (_req, res) => {
  res.json(store.state)
})

api.post('/action', (req, res) => {
  const { type, payload } = req.body ?? {}
  if (!type) throw new ApiError(400, 'Action type is required')
  res.json(store.apply(type, payload))
})

// 프로필 아바타 등 이미지 업로드 (파일만 저장하고 URL 반환)
api.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) throw new ApiError(400, 'Image file is required')
  res.json({ url: `/uploads/${relPath(req.file)}` })
})
