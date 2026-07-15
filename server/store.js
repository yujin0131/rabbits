import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DATA_DIR, DB_FILE, PHOTOS_DIR } from './config.js'
import { createSeed } from './seed.js'
import { mutations } from './mutations.js'
import { ApiError } from './errors.js'
import { safeFolder } from './util.js'

class Store {
  #state = null

  init() {
    mkdirSync(DATA_DIR, { recursive: true })
    mkdirSync(PHOTOS_DIR, { recursive: true })
    this.#state = this.#read()
    if (!existsSync(DB_FILE)) this.#write()
    return this
  }

  get state() {
    return this.#state
  }

  folderFor(profileId) {
    const p = this.#state.profiles.find((p) => p.id === profileId)
    return safeFolder(p?.folder)
  }

  apply(type, payload = {}) {
    const mutate = mutations[type]
    if (!mutate) throw new ApiError(400, `Unknown action: ${type}`)
    const photosBefore = this.#state.photos
    mutate(this.#state, payload)
    this.#prunePhotoFiles(photosBefore, this.#state.photos)
    return this.#commit()
  }

  addPhoto(photo) {
    this.#state.photos.unshift(photo)
    return this.#commit()
  }

  #commit() {
    this.#state.rev += 1
    this.#write()
    return this.#state
  }

  #read() {
    if (!existsSync(DB_FILE)) return createSeed()
    try {
      const saved = JSON.parse(readFileSync(DB_FILE, 'utf8'))
      return { ...createSeed(), ...saved, rev: saved.rev || 1, photos: saved.photos ?? [] }
    } catch {
      return createSeed()
    }
  }

  #write() {
    const tmp = `${DB_FILE}.tmp`
    writeFileSync(tmp, JSON.stringify(this.#state))
    renameSync(tmp, DB_FILE)
  }

  #prunePhotoFiles(before, after) {
    const kept = new Set(after.map((p) => p.file))
    for (const photo of before) {
      if (kept.has(photo.file)) continue
      try { unlinkSync(join(PHOTOS_DIR, photo.file)) } catch { /* already removed */ }
    }
  }
}

export const store = new Store()
