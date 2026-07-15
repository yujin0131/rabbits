import { Router } from 'express'
import { relative, sep } from 'node:path'
import { store } from './store.js'
import { upload } from './upload.js'
import { PHOTOS_DIR } from './config.js'
import { ApiError } from './errors.js'
import { newId, today } from './util.js'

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

api.post('/photos', upload.single('photo'), (req, res) => {
  if (!req.file) throw new ApiError(400, 'Image file is required')
  res.json(store.addPhoto({
    id: newId(),
    file: relPath(req.file),
    caption: (req.body.caption ?? '').trim(),
    by: req.body.by || null,
    date: today(),
    likes: [],
    comments: [],
  }))
})

api.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) throw new ApiError(400, 'Image file is required')
  res.json({ url: `/uploads/${relPath(req.file)}` })
})
