import { useEffect, useRef, useState } from 'react'
import { monthGrid, parseKey, todayKey } from '../lib/date.js'
import { IconCalendar, IconChevronLeft, IconChevron } from './Icons.jsx'

const WD = ['일', '월', '화', '수', '목', '금', '토']
const fmt = (key) => {
  const [y, m, d] = key.split('-')
  return `${y}. ${m}. ${d}.`
}

export function DateField({ label, value, min, onChange, align = 'left' }) {
  const [open, setOpen] = useState(false)
  const [vy, setVy] = useState(() => parseKey(value || todayKey()).getFullYear())
  const [vm, setVm] = useState(() => parseKey(value || todayKey()).getMonth())
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  const openCal = () => {
    const b = parseKey(value || todayKey())
    setVy(b.getFullYear()); setVm(b.getMonth()); setOpen(true)
  }
  const step = (dir) => {
    let m = vm + dir, y = vy
    if (m < 0) { m = 11; y -= 1 }
    if (m > 11) { m = 0; y += 1 }
    setVm(m); setVy(y)
  }
  const pick = (key) => { onChange(key); setOpen(false) }

  const today = todayKey()
  const grid = monthGrid(vy, vm)

  return (
    <div className="datefield" ref={ref}>
      {label && <div className="field-lead">{label}</div>}
      <button type="button" className="df-trigger" onClick={openCal}>
        <span>{fmt(value)}</span>
        <IconCalendar width="16" height="16" />
      </button>
      {open && (
        <div className={`datepop ${align}`}>
          <div className="dp-h">
            <button type="button" onClick={() => step(-1)} aria-label="이전 달"><IconChevronLeft width="16" height="16" /></button>
            <span>{vy}년 {vm + 1}월</span>
            <button type="button" onClick={() => step(1)} aria-label="다음 달"><IconChevron /></button>
          </div>
          <div className="dp-grid">
            {WD.map((d, i) => (
              <div key={d} className="dp-dow" style={i === 0 ? { color: 'var(--m1)' } : undefined}>{d}</div>
            ))}
            {grid.map((c) => {
              const cls = ['dp-cell']
              if (!c.inMonth) cls.push('mut')
              if (c.dow === 0) cls.push('sun')
              if (c.key === value) cls.push('sel')
              else if (c.key === today) cls.push('today')
              const disabled = min && c.key < min
              return (
                <button key={c.key} type="button" className={cls.join(' ')} disabled={disabled} onClick={() => pick(c.key)}>
                  {c.day}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
