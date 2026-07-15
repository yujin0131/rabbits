import express from 'express'
import { join } from 'node:path'
import { DIST_DIR, JSON_LIMIT, PHOTOS_DIR } from './config.js'
import { api } from './routes.js'
import { errorHandler } from './errors.js'

export function createApp() {
  const app = express()
  app.use(express.json({ limit: JSON_LIMIT }))

  app.use('/api', api)
  app.use('/uploads', express.static(PHOTOS_DIR, { maxAge: '7d' }))

  app.use(express.static(DIST_DIR))
  app.get(/^(?!\/(api|uploads)).*/, (_req, res) => res.sendFile(join(DIST_DIR, 'index.html')))

  app.use(errorHandler)
  return app
}
