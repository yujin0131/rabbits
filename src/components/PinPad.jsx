import { useState } from 'react'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']

export function PinPad({ title, subtitle, error, onSubmit, onCancel }) {
  const [pin, setPin] = useState('')

  const press = (k) => {
    if (k === 'del') { setPin((p) => p.slice(0, -1)); return }
    if (k === '') return
    setPin((p) => {
      if (p.length >= 4) return p
      const next = p + k
      if (next.length === 4) setTimeout(() => { onSubmit(next); setPin('') }, 130)
      return next
    })
  }

  return (
    <div className="pin-back">
      <div className="pin-card">
        {onCancel && <button className="pin-cancel" onClick={onCancel}>취소</button>}
        <div className="pin-title">{title}</div>
        {subtitle && <div className="pin-sub">{subtitle}</div>}
        <div className="pin-dots">
          {[0, 1, 2, 3].map((i) => <span key={i} className={i < pin.length ? 'pd on' : 'pd'} />)}
        </div>
        <div className={error ? 'pin-err show' : 'pin-err'}>{error || ''}</div>
        <div className="pin-keys">
          {KEYS.map((k, i) =>
            k === '' ? (
              <span key={i} />
            ) : (
              <button key={i} className={k === 'del' ? 'pk del' : 'pk'} onClick={() => press(k)}>
                {k === 'del' ? '⌫' : k}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  )
}
