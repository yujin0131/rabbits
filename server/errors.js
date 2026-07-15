export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status ?? (err.code === 'LIMIT_FILE_SIZE' ? 413 : 500)
  if (status >= 500) console.error(err)
  res.status(status).json({ error: err.message || 'Internal Server Error' })
}
