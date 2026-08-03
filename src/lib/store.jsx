import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { api } from './api.js'

const CURRENT_KEY = 'rabbit.currentId'
const tmpId = () => 'tmp_' + Math.random().toString(36).slice(2, 8)
const emptyHealth = { metrics: [], records: [] }
const pickData = (d) => ({ profiles: d.profiles, events: d.events, shopping: d.shopping, meals: d.meals, health: d.health || emptyHealth, rev: d.rev })

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState({
    profiles: [], events: [], shopping: [], meals: [], health: emptyHealth, rev: 0,
    currentId: localStorage.getItem(CURRENT_KEY) || null,
    loaded: false, offline: false,
  })
  const revRef = useRef(0)
  revRef.current = state.rev

  const refresh = useCallback(async () => {
    try {
      const data = await api.getState()
      setState((s) => {
        if (s.loaded && data.rev <= revRef.current) return { ...s, offline: false }
        return { ...s, ...pickData(data), loaded: true, offline: false }
      })
    } catch {
      setState((s) => ({ ...s, loaded: true, offline: true }))
    }
  }, [])

  useEffect(() => {
    refresh()
    const iv = setInterval(() => { if (document.visibilityState === 'visible') refresh() }, 3000)
    const onFocus = () => refresh()
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onFocus)
    return () => { clearInterval(iv); window.removeEventListener('focus', onFocus); document.removeEventListener('visibilitychange', onFocus) }
  }, [refresh])

  const send = useCallback(async (type, payload, optimistic) => {
    if (optimistic) setState((s) => ({ ...s, ...optimistic(s) }))
    try {
      const data = await api.action(type, payload)
      setState((s) => ({ ...s, ...pickData(data), offline: false }))
    } catch {
      setState((s) => ({ ...s, offline: true }))
      refresh()
    }
  }, [refresh])

  const setCurrent = (id) => {
    if (id) localStorage.setItem(CURRENT_KEY, id)
    else localStorage.removeItem(CURRENT_KEY)
    setState((s) => ({ ...s, currentId: id }))
  }

  const actions = {
    selectProfile: (id) => setCurrent(id),

    addProfile: (profile) =>
      send('addProfile', { profile }, (s) => ({ profiles: [...s.profiles, { id: tmpId(), ...profile }] })),
    updateProfile: (id, patch) =>
      send('updateProfile', { id, patch }, (s) => ({ profiles: s.profiles.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
    removeProfile: (id) => {
      if (id === state.currentId) setCurrent(null)
      send('removeProfile', { id }, (s) => ({ profiles: s.profiles.filter((p) => p.id !== id) }))
    },

    addEvent: (event) => send('addEvent', { event }, (s) => ({ events: [...s.events, { id: tmpId(), ...event }] })),
    updateEvent: (id, patch) => send('updateEvent', { id, patch }, (s) => ({ events: s.events.map((e) => (e.id === id ? { ...e, ...patch } : e)) })),
    removeEvent: (id) => send('removeEvent', { id }, (s) => ({ events: s.events.filter((e) => e.id !== id) })),

    addShopping: (item) => send('addShopping', { item }, (s) => ({ shopping: [...s.shopping, { id: tmpId(), done: false, ...item }] })),
    toggleShopping: (id) => send('toggleShopping', { id }, (s) => ({ shopping: s.shopping.map((i) => (i.id === id ? { ...i, done: !i.done } : i)) })),
    removeShopping: (id) => send('removeShopping', { id }, (s) => ({ shopping: s.shopping.filter((i) => i.id !== id) })),

    setMeal: (date, slot, dish, by) =>
      send('setMeal', { date, slot, dish, by }, (s) => {
        const rest = s.meals.filter((m) => !(m.date === date && m.slot === slot))
        return { meals: dish && dish.trim() ? [...rest, { id: tmpId(), date, slot, dish: dish.trim(), by }] : rest }
      }),

    addHealthRecord: (record) =>
      send('addHealthRecord', { record }, (s) => ({
        health: { ...s.health, records: [...s.health.records, { id: tmpId(), ...record }] },
      })),
    updateHealthRecord: (id, patch) =>
      send('updateHealthRecord', { id, patch }, (s) => ({
        health: { ...s.health, records: s.health.records.map((r) => (r.id === id ? { ...r, ...patch } : r)) },
      })),
    removeHealthRecord: (id) =>
      send('removeHealthRecord', { id }, (s) => ({
        health: { ...s.health, records: s.health.records.filter((r) => r.id !== id) },
      })),

    addMetric: (metric, trackFor) =>
      send('addMetric', { metric, trackFor }, (s) => {
        const id = tmpId()
        const metrics = [...s.health.metrics, { id, type: 'num', ...metric }]
        const tracked = trackFor
          ? { ...s.health.tracked, [trackFor]: [...(s.health.tracked?.[trackFor] || []), id] }
          : s.health.tracked
        return { health: { ...s.health, metrics, tracked } }
      }),
    setTracked: (profileId, ids) =>
      send('setTracked', { profileId, ids }, (s) => ({
        health: { ...s.health, tracked: { ...s.health.tracked, [profileId]: [...ids] } },
      })),
    updateMetric: (id, patch) =>
      send('updateMetric', { id, patch }, (s) => ({
        health: { ...s.health, metrics: s.health.metrics.map((m) => (m.id === id ? { ...m, ...patch } : m)) },
      })),
    removeMetric: (id) =>
      send('removeMetric', { id }, (s) => ({
        health: { ...s.health, metrics: s.health.metrics.filter((m) => m.id !== id) },
      })),
  }

  if (!state.loaded) {
    return (
      <div className="splash">
        <div className="brand">rabbits<span className="dot">.</span></div>
      </div>
    )
  }

  return <StoreContext.Provider value={{ ...state, ...actions }}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
