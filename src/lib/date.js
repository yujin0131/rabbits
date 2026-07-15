const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export const pad = (n) => String(n).padStart(2, '0')

export function ymd(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function todayKey() {
  return ymd(new Date())
}

export function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number)
  const dt = new Date(y, m - 1, d + n)
  return ymd(dt)
}

export function parseKey(key) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function weekdayName(key) {
  return WEEKDAYS[parseKey(key).getDay()]
}

export function longLabel(key) {
  const dt = parseKey(key)
  return `${dt.getMonth() + 1}월 ${dt.getDate()}일 ${WEEKDAYS[dt.getDay()]}요일`
}

export function relativeLabel(key) {
  const t = todayKey()
  if (key === t) return '오늘'
  if (key === addDays(t, 1)) return '내일'
  const dt = parseKey(key)
  return `${dt.getMonth() + 1}월 ${dt.getDate()}일 ${WEEKDAYS[dt.getDay()]}요일`
}

export function daysUntil(key) {
  const a = parseKey(todayKey())
  const b = parseKey(key)
  return Math.round((b - a) / 86400000)
}

export function formatTime(t) {
  if (!t) return ''
  const [h, m] = t.split(':').map(Number)
  const ap = h < 12 ? '오전' : '오후'
  const hh = h % 12 === 0 ? 12 : h % 12
  return `${ap} ${hh}:${pad(m)}`
}

export function weekKeys(key) {
  const dt = parseKey(key)
  const offset = (dt.getDay() + 6) % 7
  const monday = addDays(key, -offset)
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

export function monthGrid(year, month) {
  const first = new Date(year, month, 1)
  const start = new Date(year, month, 1 - first.getDay())
  return Array.from({ length: 42 }, (_, i) => {
    const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    return { key: ymd(dt), day: dt.getDate(), inMonth: dt.getMonth() === month, dow: dt.getDay() }
  })
}

export function eventEnd(e) {
  return e.endDate && e.endDate > e.date ? e.endDate : e.date
}

export function eventMembers(e) {
  if (Array.isArray(e.profileIds) && e.profileIds.length) return e.profileIds
  return [e.profileId ?? 'family']
}

export function coversDay(e, key) {
  return e.date <= key && key <= eventEnd(e)
}

export function shortRange(start, end) {
  if (!end || end <= start) return null
  const a = parseKey(start)
  const b = parseKey(end)
  return `${a.getMonth() + 1}/${a.getDate()}–${b.getMonth() + 1}/${b.getDate()}`
}

const DAY_MS = 86400000
const colOf = (weekStart, key) => Math.round((parseKey(key) - parseKey(weekStart)) / DAY_MS)

export function layoutWeek(weekKeys, events, maxLanes = 3) {
  const start = weekKeys[0]
  const end = weekKeys[6]
  const inWeek = events
    .filter((e) => e.date <= end && eventEnd(e) >= start)
    .sort((a, b) => {
      const ma = eventEnd(a) > a.date
      const mb = eventEnd(b) > b.date
      if (ma !== mb) return ma ? -1 : 1
      if (a.date !== b.date) return a.date < b.date ? -1 : 1
      return (a.time || '').localeCompare(b.time || '')
    })

  const lanes = []
  const placed = []
  for (const e of inWeek) {
    const s = Math.max(0, colOf(start, e.date))
    const en = Math.min(6, colOf(start, eventEnd(e)))
    let lane = 0
    while (lanes[lane]?.some((r) => s <= r.en && en >= r.s)) lane++
    ;(lanes[lane] ??= []).push({ s, en })
    placed.push({
      event: e,
      lane,
      start: s,
      span: en - s + 1,
      continuesLeft: e.date < start,
      continuesRight: eventEnd(e) > end,
    })
  }

  const segments = placed.filter((p) => p.lane < maxLanes)
  const overflow = Array(7).fill(0)
  for (const p of placed) {
    if (p.lane < maxLanes) continue
    for (let c = p.start; c < p.start + p.span; c++) overflow[c]++
  }
  return { segments, overflow }
}

export const SLOTS = [
  { id: 'breakfast', label: '아침' },
  { id: 'lunch', label: '점심' },
  { id: 'dinner', label: '저녁' },
]
