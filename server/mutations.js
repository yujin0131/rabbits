import { newId, today } from './util.js'

export const mutations = {
  addProfile: (s, { profile }) => { s.profiles.push({ id: newId(), ...profile }) },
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

  removePhoto: (s, { id }) => { s.photos = s.photos.filter((p) => p.id !== id) },

  addPost: (s, { post }) => {
    s.photos.unshift({
      id: newId(),
      by: post.by || null,
      caption: (post.caption ?? '').trim(),
      file: post.file ?? null,
      date: today(),
      likes: [],
      comments: [],
    })
  },
  toggleLike: (s, { id, by }) => {
    const p = s.photos.find((x) => x.id === id)
    if (!p || !by) return
    p.likes = p.likes || []
    p.likes = p.likes.includes(by) ? p.likes.filter((x) => x !== by) : [...p.likes, by]
  },
  addComment: (s, { id, by, text }) => {
    const p = s.photos.find((x) => x.id === id)
    if (!p || !text?.trim()) return
    p.comments = p.comments || []
    p.comments.push({ id: newId(), by: by || null, text: text.trim(), date: today() })
  },
  removeComment: (s, { id, commentId }) => {
    const p = s.photos.find((x) => x.id === id)
    if (!p) return
    p.comments = (p.comments || []).filter((c) => c.id !== commentId)
  },
}
