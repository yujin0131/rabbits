const PALETTE = ['#F26B54', '#5AA0C8', '#4FA98A', '#9B7BD4', '#E06B9E', '#3FA0A8']
const FAMILY = '#F0A83C'

export function memberColor(profiles, id) {
  if (id === 'family') return FAMILY
  const i = profiles.findIndex((p) => p.id === id)
  return i < 0 ? FAMILY : PALETTE[i % PALETTE.length]
}

export function memberName(profiles, id) {
  if (id === 'family') return '가족'
  return profiles.find((p) => p.id === id)?.name ?? ''
}

export function memberNames(profiles, ids) {
  return ids.map((id) => memberName(profiles, id)).filter(Boolean).join(', ')
}
