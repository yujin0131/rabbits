import { useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { AppHeader } from '../components/AppHeader.jsx'
import { Sheet } from '../components/Sheet.jsx'
import { IconYoutube, IconChevron, IconPlay, IconTrash } from '../components/Icons.jsx'
import { todayKey, addDays, relativeLabel, weekdayName, parseKey, SLOTS } from '../lib/date.js'
import { memberColor, memberName } from '../lib/colors.js'
import { recipeQueries, searchUrl } from '../lib/youtube.js'

const isWeekend = (key) => {
  const d = parseKey(key).getDay()
  return d === 0 || d === 6
}
const slotsForDate = (key) => (isWeekend(key) ? SLOTS : SLOTS.filter((s) => s.id === 'dinner'))
const monthDay = (key) => {
  const [, m, d] = key.split('-').map(Number)
  return `${m}/${d}`
}

export default function Meals() {
  const { profiles, meals, setMeal, currentId } = useStore()
  const today = todayKey()
  const [editing, setEditing] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const find = (date, slot) => meals.find((m) => m.date === date && m.slot === slot)
  const dinner = find(today, 'dinner')
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i))
  const visibleDays = showAll ? week : week.slice(0, 3)

  const dayLabel = (k) => (k === today ? '오늘' : k === addDays(today, 1) ? '내일' : `${weekdayName(k)}요일`)

  return (
    <div className="screen-scroll">
      <AppHeader date="이번 주 식탁" title="식사" />

      <div className="meal-hero">
        <div className="bg" />
        <div className="inner">
          <button className="mh-tap" onClick={() => setEditing({ date: today, slot: 'dinner' })}>
            <div className="eyebrow">오늘 저녁</div>
            <div className="dish">{dinner ? dinner.dish : '—'}</div>
            <div className="sub">{dinner ? `${memberName(profiles, dinner.by)}이 등록` : '탭해서 오늘 저녁을 등록하세요'}</div>
          </button>
          {isWeekend(today) && (
            <div className="meal-row">
              {['breakfast', 'lunch'].map((sid) => {
                const m = find(today, sid)
                return (
                  <button key={sid} className="meal-pill" onClick={() => setEditing({ date: today, slot: sid })}>
                    <div className="l">{SLOTS.find((s) => s.id === sid).label}</div>
                    <div className="v">{m ? m.dish : '—'}</div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className="card pad">
        <div className="card-h">
          <span className="t">주간 식단</span>
          <button className="more" onClick={() => setShowAll((v) => !v)}>{showAll ? '접기' : '전체'}</button>
        </div>
        <div className="mealweek">
          {visibleDays.map((k) => (
            <div key={k} className={k === today ? 'mday on' : 'mday'}>
              <div className="mday-h">
                <span className="lb">{dayLabel(k)}</span>
                <span className="dt">{monthDay(k)}</span>
                {isWeekend(k) && <span className="tag">주말</span>}
              </div>
              {slotsForDate(k).map((s) => {
                const m = find(k, s.id)
                return (
                  <button key={s.id} className="mslot" onClick={() => setEditing({ date: k, slot: s.id })}>
                    <span className="sl">{s.label}</span>
                    <span className={m ? 'dish' : 'dish none'}>{m ? m.dish : '-'}</span>
                    <span className="go"><IconChevron /></span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {dinner && (
        <div className="card pad">
          <div className="card-h">
            <span className="t"><span className="ic"><IconYoutube /></span>{dinner.dish} 요리법</span>
            <span className="more">유튜브</span>
          </div>
          {recipeQueries(dinner.dish).map((r) => (
            <a key={r.q} className="yt-card" href={searchUrl(r.q)} target="_blank" rel="noreferrer">
              <span className="thumb"><span className="pl" style={{ background: '#E23B2E' }}><IconPlay /></span></span>
              <span className="yt-meta">
                <span className="ct">{r.label}</span>
                <span className="cch">유튜브에서 검색해서 열기</span>
              </span>
            </a>
          ))}
        </div>
      )}

      {editing && (
        <MealEditor
          profiles={profiles}
          date={editing.date}
          slot={editing.slot}
          existing={find(editing.date, editing.slot)}
          defaultBy={currentId}
          onSave={(dish, by) => { setMeal(editing.date, editing.slot, dish, by); setEditing(null) }}
          onClear={() => { setMeal(editing.date, editing.slot, '', null); setEditing(null) }}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}

function MealEditor({ profiles, date, slot, existing, defaultBy, onSave, onClear, onClose }) {
  const [dish, setDish] = useState(existing?.dish ?? '')
  const [by, setBy] = useState(existing?.by ?? defaultBy ?? profiles[0]?.id)
  const slotLabel = SLOTS.find((s) => s.id === slot)?.label ?? ''

  return (
    <Sheet title={`${relativeLabel(date)} ${slotLabel}`} onClose={onClose}>
      <div className="field"><input value={dish} onChange={(e) => setDish(e.target.value)} placeholder="메뉴 이름 (예: 된장찌개)" autoFocus /></div>
      <div className="picker">
        {profiles.map((p) => (
          <button key={p.id} className={by === p.id ? 'pick on' : 'pick'} onClick={() => setBy(p.id)}>
            <i style={{ background: memberColor(profiles, p.id) }} />{p.name}
          </button>
        ))}
      </div>
      <button className="btn-primary" disabled={!dish.trim()} onClick={() => onSave(dish, by)}>
        {existing ? '수정하기' : '등록하기'}
      </button>
      {dish.trim() && (
        <a className="yt-card" href={searchUrl(`${dish.trim()} 레시피`)} target="_blank" rel="noreferrer" style={{ marginTop: 6 }}>
          <span className="thumb"><span className="pl" style={{ background: '#E23B2E' }}><IconPlay /></span></span>
          <span className="yt-meta"><span className="ct">{dish.trim()} 요리법 찾아보기</span><span className="cch">유튜브에서 열기</span></span>
        </a>
      )}
      {existing && (
        <button className="btn-danger" onClick={onClear} style={{ marginTop: 8 }}><IconTrash /> 메뉴 지우기</button>
      )}
    </Sheet>
  )
}
