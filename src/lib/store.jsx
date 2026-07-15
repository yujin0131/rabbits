import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { api } from './api.js'
import { todayKey } from './date.js'

const CURRENT_KEY = 'rabbit.currentId'
const tmpId = () => 'tmp_' + Math.random().toString(36).slice(2, 8)
const pickData = (d) => ({ profiles: d.profiles, events: d.events, shopping: d.shopping, meals: d.meals, photos: d.photos || [], rev: d.rev })

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState({
    profiles: [], events: [], shopping: [], meals: [], photos: [], rev: 0,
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

    uploadPhoto: async (file, caption, by) => {
      const data = await api.uploadPhoto(file, caption, by)
      setState((s) => ({ ...s, ...pickData(data), offline: false }))
    },
    removePhoto: (id) => send('removePhoto', { id }, (s) => ({ photos: s.photos.filter((p) => p.id !== id) })),

    addPost: (caption, by) =>
      send('addPost', { post: { caption, by } }, (s) => ({
        photos: [{ id: tmpId(), by, caption: caption.trim(), file: null, date: todayKey(), likes: [], comments: [] }, ...s.photos],
      })),
    toggleLike: (id, by) =>
      send('toggleLike', { id, by }, (s) => ({
        photos: s.photos.map((p) => {
          if (p.id !== id) return p
          const likes = p.likes || []
          return { ...p, likes: likes.includes(by) ? likes.filter((x) => x !== by) : [...likes, by] }
        }),
      })),
    addComment: (id, by, text) =>
      send('addComment', { id, by, text }, (s) => ({
        photos: s.photos.map((p) =>
          p.id === id ? { ...p, comments: [...(p.comments || []), { id: tmpId(), by, text: text.trim(), date: todayKey() }] } : p,
        ),
      })),
    removeComment: (id, commentId) =>
      send('removeComment', { id, commentId }, (s) => ({
        photos: s.photos.map((p) => (p.id === id ? { ...p, comments: (p.comments || []).filter((c) => c.id !== commentId) } : p)),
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
