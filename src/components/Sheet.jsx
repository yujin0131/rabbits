import { useEffect } from 'react'
import { IconClose } from './Icons.jsx'

export function Sheet({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="sheet-back" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="grip" />
        <button className="sheet-close" onClick={onClose} aria-label="닫기"><IconClose /></button>
        {title && <h3>{title}</h3>}
        {children}
      </div>
    </div>
  )
}
