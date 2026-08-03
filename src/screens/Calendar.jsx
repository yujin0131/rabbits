import { useRef, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { AppHeader } from '../components/AppHeader.jsx'
import { Sheet } from '../components/Sheet.jsx'
import { IconPlus, IconChevronLeft, IconChevron, IconTrash } from '../components/Icons.jsx'
import { DateField } from '../components/DateField.jsx'
import { monthGrid, todayKey, longLabel, formatTime, parseKey, coversDay, shortRange, layoutWeek, eventMembers, pad } from '../lib/date.js'
import { memberColor, memberNames } from '../lib/colors.js'

export default function Calendar() {
  const { profiles, events, addEvent, updateEvent, removeEvent, currentId } = useStore()
  const today = todayKey()
  const now = parseKey(today)
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [selected, setSelected] = useState(today)
  const [hidden, setHidden] = useState(() => new Set())
  const [editing, setEditing] = useState(null)
  const [viewing, setViewing] = useState(null)
  const detailRef = useRef(null)

  const selectDay = (key) => {
    setSelected(key)
    detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const shown = (id) => !hidden.has(id)
  const toggle = (id) =>
    setHidden((s) => {
      const n = new Set(s)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })

  const grid = monthGrid(year, month)
  const visible = events.filter((e) => eventMembers(e).some(shown))
  const weeks = Array.from({ length: 6 }, (_, i) => grid.slice(i * 7, i * 7 + 7))
  const dayEvents = visible
    .filter((e) => coversDay(e, selected))
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''))

  const step = (dir) => {
    let m = month + dir
    let y = year
    if (m < 0) { m = 11; y -= 1 }
    if (m > 11) { m = 0; y += 1 }
    setMonth(m); setYear(y)
  }

  return (
    <div className="screen-scroll">
      <AppHeader date="가족 캘린더" title="일정" />

      <div className="filters">
        {profiles.map((p) => (
          <button key={p.id} className={shown(p.id) ? 'fchip' : 'fchip off'} onClick={() => toggle(p.id)}>
            <i style={{ background: memberColor(profiles, p.id) }} />{p.name}
          </button>
        ))}
        <button className={shown('family') ? 'fchip' : 'fchip off'} onClick={() => toggle('family')}>
          <i style={{ background: memberColor(profiles, 'family') }} />가족
        </button>
      </div>

      <div className="card pad">
        <div className="cal-h">
          <span className="mon">{year}년 {month + 1}월</span>
          <span className="cal-nav">
            <button onClick={() => step(-1)} aria-label="이전 달"><IconChevronLeft width="16" height="16" /></button>
            <button onClick={() => step(1)} aria-label="다음 달"><IconChevron /></button>
          </span>
        </div>
        <div className="cal-dows">
          {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
            <div key={d} className="dow" style={i === 0 ? { color: 'var(--m1)' } : undefined}>{d}</div>
          ))}
        </div>
        <div className="cal-weeks">
          {weeks.map((week, wi) => {
            const { segments, overflow } = layoutWeek(week.map((c) => c.key), visible)
            return (
              <div key={wi} className="cal-week">
                {week.map((c, ci) => {
                  const cls = ['cal-cell']
                  if (!c.inMonth) cls.push('mut')
                  if (c.dow === 0) cls.push('sun')
                  if (c.key === selected) cls.push('sel')
                  if (c.key === today) cls.push('today')
                  return (
                    <button
                      key={c.key}
                      className={cls.join(' ')}
                      style={{ gridColumn: ci + 1, gridRow: '1 / -1' }}
                      onClick={() => selectDay(c.key)}
                    >
                      <span className="d">{c.day}</span>
                      {overflow[ci] > 0 && <span className="more-ev">+{overflow[ci]}</span>}
                    </button>
                  )
                })}
                {segments.map((seg) => {
                  const color = memberColor(profiles, eventMembers(seg.event)[0])
                  const timed = !!seg.event.time
                  const outOfMonth = week
                    .slice(seg.start, seg.start + seg.span)
                    .every((c) => !c.inMonth)
                  return (
                    <button
                      type="button"
                      key={seg.event.id}
                      className={`ev-bar${timed ? ' timed' : ''}${seg.continuesLeft ? ' cl' : ''}${seg.continuesRight ? ' cr' : ''}${outOfMonth ? ' mut' : ''}`}
                      style={{
                        gridColumn: `${seg.start + 1} / span ${seg.span}`,
                        gridRow: seg.lane + 2,
                        ...(timed ? null : { background: color }),
                      }}
                      onClick={() => setViewing(seg.event)}
                    >
                      {timed && <i className="ev-dot" style={{ background: color }} />}
                      <span className="ev-t">{seg.event.title}</span>
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      <div className="card pad" ref={detailRef} style={{ scrollMarginTop: 12 }}>
        <div className="card-h">
          <span className="t">{longLabel(selected)}</span>
          <button className="more" onClick={() => setEditing('new')}>추가 <IconPlus /></button>
        </div>
        {dayEvents.length === 0 ? (
          <div className="empty">이 날의 일정이 없어요</div>
        ) : (
          <div className="sched">
            {dayEvents.map((e) => (
              <div key={e.id} className="sched-item">
                <button className="sched-main" onClick={() => setViewing(e)}>
                  <span className="tick" style={{ background: memberColor(profiles, eventMembers(e)[0]) }} />
                  <span className="body">
                    <span className="ttl">{e.title}</span>
                    <span className="meta">
                      {memberNames(profiles, eventMembers(e))}
                      {e.place ? ` · ${e.place}` : ''}
                      {shortRange(e.date, e.endDate) ? ` · ${shortRange(e.date, e.endDate)}` : ''}
                    </span>
                  </span>
                  {e.time && <span className="time">{formatTime(e.time)}</span>}
                </button>
                <button className="icon-btn del" onClick={() => removeEvent(e.id)} aria-label="삭제"><IconTrash /></button>
              </div>
            ))}
          </div>
        )}
      </div>

      {viewing && (
        <EventDetail
          profiles={profiles}
          event={viewing}
          onEdit={() => { setEditing(viewing); setViewing(null) }}
          onDelete={() => {
            if (window.confirm('이 일정을 삭제할까요?')) { removeEvent(viewing.id); setViewing(null) }
          }}
          onClose={() => setViewing(null)}
        />
      )}

      {editing && (
        <EventEditor
          profiles={profiles}
          existing={editing === 'new' ? null : editing}
          defaultWho={currentId}
          defaultDate={selected}
          onClose={() => setEditing(null)}
          onSave={(data) => {
            if (editing === 'new') addEvent(data)
            else updateEvent(editing.id, data)
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}

function EventDetail({ profiles, event, onEdit, onDelete, onClose }) {
  const members = eventMembers(event)
  const range = shortRange(event.date, event.endDate)
  return (
    <Sheet title={event.title} onClose={onClose}>
      <div className="ev-detail">
        <div className="ev-d-row">
          <span className="ev-d-tick" style={{ background: memberColor(profiles, members[0]) }} />
          <div className="ev-d-lines">
            <div className="ev-d-main">{longLabel(event.date)}{range ? ` – ${longLabel(event.endDate)}` : ''}</div>
            <div className="ev-d-sub">{event.time ? formatTime(event.time) : '하루종일'}</div>
          </div>
        </div>
        {event.place && (
          <div className="ev-d-item"><span className="ev-d-k">장소</span><span className="ev-d-v">{event.place}</span></div>
        )}
        <div className="ev-d-item"><span className="ev-d-k">참여</span><span className="ev-d-v">{memberNames(profiles, members)}</span></div>
      </div>
      <div className="ev-d-actions">
        <button className="btn-outline danger" onClick={onDelete}>삭제</button>
        <button className="btn-primary" onClick={onEdit}>수정하기</button>
      </div>
    </Sheet>
  )
}

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1)
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5)

function EventEditor({ profiles, existing, defaultWho, defaultDate, onClose, onSave }) {
  const [title, setTitle] = useState(existing?.title ?? '')
  const [date, setDate] = useState(existing?.date ?? defaultDate)
  const [endDate, setEndDate] = useState(existing?.endDate ?? existing?.date ?? defaultDate)
  const [place, setPlace] = useState(existing?.place ?? '')
  const [who, setWho] = useState(() => new Set(existing ? eventMembers(existing) : [defaultWho ?? profiles[0]?.id ?? 'family']))

  const t0 = existing?.time ? existing.time.split(':').map(Number) : null
  const [hasTime, setHasTime] = useState(!!t0)
  const [ampm, setAmpm] = useState(t0 && t0[0] >= 12 ? 'PM' : 'AM')
  const [hour12, setHour12] = useState(t0 ? (t0[0] % 12 === 0 ? 12 : t0[0] % 12) : 9)
  const [minute, setMinute] = useState(t0 ? (Math.round(t0[1] / 5) * 5) % 60 : 0)

  const onStart = (v) => {
    setDate(v)
    if (v > endDate) setEndDate(v)
  }

  const toggleWho = (id) =>
    setWho((s) => {
      if (id === 'family') return new Set(['family'])
      const n = new Set(s)
      n.delete('family')
      n.has(id) ? n.delete(id) : n.add(id)
      if (n.size === 0) n.add(id)
      return n
    })

  const save = () => {
    const end = endDate < date ? date : endDate
    const h24 = (hour12 % 12) + (ampm === 'PM' ? 12 : 0)
    const time = hasTime ? `${pad(h24)}:${pad(minute)}` : ''
    onSave({ title: title.trim(), date, endDate: end, time, place: place.trim(), profileIds: [...who] })
  }

  return (
    <Sheet title={existing ? '일정 수정' : '일정 추가'} onClose={onClose}>
      <div className="field">
        <div className="field-lead">일정 이름</div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="예: 가족 여행" autoFocus />
      </div>
      <div className="row">
        <DateField label="시작일" value={date} onChange={onStart} align="left" />
        <DateField label="종료일" value={endDate} min={date} onChange={setEndDate} align="right" />
      </div>

      <div className="time-block">
        <div className="time-head">
          <span className="field-lead">시간</span>
          <div className="seg-mini">
            <button className={!hasTime ? 'on' : ''} onClick={() => setHasTime(false)}>하루종일</button>
            <button className={hasTime ? 'on' : ''} onClick={() => setHasTime(true)}>지정</button>
          </div>
        </div>
        {hasTime && (
          <div className="time-pick">
            <div className="seg-mini ampm">
              <button className={ampm === 'AM' ? 'on' : ''} onClick={() => setAmpm('AM')}>오전</button>
              <button className={ampm === 'PM' ? 'on' : ''} onClick={() => setAmpm('PM')}>오후</button>
            </div>
            <select className="tsel" value={hour12} onChange={(e) => setHour12(Number(e.target.value))}>
              {HOURS.map((h) => <option key={h} value={h}>{h}시</option>)}
            </select>
            <select className="tsel" value={minute} onChange={(e) => setMinute(Number(e.target.value))}>
              {MINUTES.map((m) => <option key={m} value={m}>{pad(m)}분</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="field">
        <div className="field-lead">장소 (선택)</div>
        <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="예: 대구 할머니 댁" />
      </div>

      <div className="field-lead" style={{ marginBottom: 8 }}>참여하는 사람 (여러 명 선택 가능)</div>
      <div className="picker">
        {profiles.map((p) => (
          <button key={p.id} className={who.has(p.id) ? 'pick on' : 'pick'} onClick={() => toggleWho(p.id)}>
            <i style={{ background: memberColor(profiles, p.id) }} />{p.name}
          </button>
        ))}
        <button className={who.has('family') ? 'pick on' : 'pick'} onClick={() => toggleWho('family')}>
          <i style={{ background: memberColor(profiles, 'family') }} />가족
        </button>
      </div>
      <button className="btn-primary" disabled={!title.trim()} onClick={save}>{existing ? '수정하기' : '추가하기'}</button>
    </Sheet>
  )
}
