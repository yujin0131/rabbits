import { newId, today } from './util.js'
import { BODY_METRIC_IDS } from './seed.js'

const ensureHealth = (s) => {
  if (!s.health) s.health = { metrics: [], records: [], tracked: {} }
  s.health.metrics ??= []
  s.health.records ??= []
  s.health.tracked ??= {}
  return s.health
}

export const mutations = {
  addProfile: (s, { profile }) => {
    const id = newId()
    s.profiles.push({ id, ...profile })
    const h = ensureHealth(s)
    h.tracked[id] = [...BODY_METRIC_IDS]
  },
  updateProfile: (s, { id, patch }) => { s.profiles = s.profiles.map((p) => (p.id === id ? { ...p, ...patch } : p)) },
  removeProfile: (s, { id }) => { s.profiles = s.profiles.filter((p) => p.id !== id) },

  addEvent: (s, { event }) => { s.events.push({ id: newId(), ...event }) },
  updateEvent: (s, { id, patch }) => { s.events = s.events.map((e) => (e.id === id ? { ...e, ...patch } : e)) },
  removeEvent: (s, { id }) => { s.events = s.events.filter((e) => e.id !== id) },

  addShopping: (s, { item }) => { s.shopping.push({ id: newId(), done: false, ...item }) },
  toggleShopping: (s, { id }) => { s.shopping = s.shopping.map((i) => (i.id === id ? { ...i, done: !i.done } : i)) },
  removeShopping: (s, { id }) => { s.shopping = s.shopping.filter((i) => i.id !== id) },

  setMeal: (s, { date, slot, dish, by }) => {
    s.meals = s.meals.filter((m) => !(m.date === date && m.slot === slot))
    if (dish?.trim()) s.meals.push({ id: newId(), date, slot, dish: dish.trim(), by })
  },

  // 건강검진 항목(카탈로그)
  addMetric: (s, { metric, trackFor }) => {
    const h = ensureHealth(s)
    const id = newId()
    // custom: true → 앱에서 만든 항목. 카탈로그(seed) 항목과 구분해 재시작 시 살려둔다.
    h.metrics.push({ id, type: 'num', ...metric, custom: true })
    if (trackFor) h.tracked[trackFor] = [...(h.tracked[trackFor] || []), id]
  },
  updateMetric: (s, { id, patch }) => {
    const h = ensureHealth(s)
    h.metrics = h.metrics.map((m) => (m.id === id ? { ...m, ...patch } : m))
  },
  removeMetric: (s, { id }) => {
    const h = ensureHealth(s)
    h.metrics = h.metrics.filter((m) => m.id !== id)
    for (const pid of Object.keys(h.tracked)) h.tracked[pid] = h.tracked[pid].filter((x) => x !== id)
    h.records = h.records.map((r) => {
      if (!r.values || !(id in r.values)) return r
      const { [id]: _drop, ...rest } = r.values
      return { ...r, values: rest }
    })
  },

  // 사람별 기록 항목 지정
  setTracked: (s, { profileId, ids }) => {
    const h = ensureHealth(s)
    h.tracked[profileId] = [...ids]
  },

  // 건강 기록 (한 사람의 한 날짜 검진 = 레코드)
  addHealthRecord: (s, { record }) => {
    const h = ensureHealth(s)
    h.records.push({ id: newId(), profileId: record.profileId, date: record.date || today(), values: record.values || {} })
  },
  updateHealthRecord: (s, { id, patch }) => {
    const h = ensureHealth(s)
    h.records = h.records.map((r) => (r.id === id ? { ...r, ...patch } : r))
  },
  removeHealthRecord: (s, { id }) => {
    const h = ensureHealth(s)
    h.records = h.records.filter((r) => r.id !== id)
  },
}
