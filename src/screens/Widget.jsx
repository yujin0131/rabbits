import { useStore } from '../lib/store.jsx'
import { todayKey, longLabel, eventEnd, eventMembers, formatTime, relativeLabel, coversDay } from '../lib/date.js'
import { memberColor, memberNames } from '../lib/colors.js'

export default function Widget() {
  const { profiles, events } = useStore()
  const today = todayKey()

  const upcoming = events
    .filter((e) => eventEnd(e) >= today)
    .sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')))
    .slice(0, 8)

  return (
    <div className="wg">
      <div className="wg-head">
        <span className="wg-date">{longLabel(today)}</span>
        <span className="wg-brand">가족 캘린더</span>
      </div>

      {upcoming.length === 0 ? (
        <div className="wg-empty">예정된 일정이 없어요</div>
      ) : (
        <div className="wg-list">
          {upcoming.map((e) => {
            const members = eventMembers(e)
            return (
              <div key={e.id} className={coversDay(e, today) ? 'wg-item on' : 'wg-item'}>
                <span className="wg-dots">
                  {members.slice(0, 3).map((m, i) => (
                    <i key={i} style={{ background: memberColor(profiles, m) }} />
                  ))}
                </span>
                <span className="wg-body">
                  <span className="wg-ttl">{e.title}</span>
                  <span className="wg-meta">{memberNames(profiles, members)}{e.place ? ` · ${e.place}` : ''}</span>
                </span>
                <span className="wg-when">
                  {coversDay(e, today) && e.time ? formatTime(e.time) : relativeLabel(e.date)}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
