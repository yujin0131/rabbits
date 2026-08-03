import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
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
    mutate(this.#state, payload)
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
      const seed = createSeed()
      const saved = JSON.parse(readFileSync(DB_FILE, 'utf8'))
      const savedHealth = saved.health ?? {}

      // 항목 카탈로그: 이름·단위·참고치·순서는 seed가 기준(코드에서 고치면 반영되고, 빼면 화면에서 사라진다).
      // 앱에서 직접 만든 항목(custom: true)만 저장본에서 살려 뒤에 붙인다. 기록(record)은 id로 참조하므로 무관.
      const seedIds = new Set(seed.health.metrics.map((m) => m.id))
      const custom = (savedHealth.metrics ?? []).filter((m) => m.custom && !seedIds.has(m.id))

      const metrics = [...seed.health.metrics, ...custom]

      // 카탈로그에서 빠진 항목은 추적 목록에서도 정리한다(기록 안의 값은 건드리지 않는다).
      const live = new Set(metrics.map((m) => m.id))
      const savedTracked = savedHealth.tracked ?? seed.health.tracked
      const tracked = Object.fromEntries(
        Object.entries(savedTracked).map(([pid, ids]) => [pid, ids.filter((id) => live.has(id))]),
      )

      const health = { metrics, tracked, records: savedHealth.records ?? seed.health.records }

      const merged = { ...seed, ...saved, rev: saved.rev || 1, health }
      delete merged.photos // 구버전 SNS 데이터 정리
      return merged
    } catch {
      return createSeed()
    }
  }

  #write() {
    const tmp = `${DB_FILE}.tmp`
    writeFileSync(tmp, JSON.stringify(this.#state))
    renameSync(tmp, DB_FILE)
  }
}

export const store = new Store()
