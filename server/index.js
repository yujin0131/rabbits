import { createApp } from './app.js'
import { store } from './store.js'
import { DB_FILE, PORT } from './config.js'

store.init()

const server = createApp().listen(PORT, () => {
  console.log(`rabbits server listening on :${PORT} (data: ${DB_FILE})`)
})

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}
