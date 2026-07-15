async function toJson(res) {
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export const api = {
  getState: () => fetch('/api/state').then(toJson),

  action: (type, payload) =>
    fetch('/api/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, payload }),
    }).then(toJson),

  uploadPhoto: (file, caption, by) => {
    const form = new FormData()
    if (by) form.append('by', by)
    form.append('caption', caption ?? '')
    form.append('photo', file)
    return fetch('/api/photos', { method: 'POST', body: form }).then(toJson)
  },

  uploadImage: (file, folder) => {
    const form = new FormData()
    if (folder) form.append('folder', folder)
    form.append('image', file)
    return fetch('/api/upload', { method: 'POST', body: form }).then(toJson)
  },
}
