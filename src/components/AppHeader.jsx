import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { Avatar, avatarBg } from './Avatar.jsx'
import { IconExit } from './Icons.jsx'

export function AppHeader({ date, title }) {
  const navigate = useNavigate()
  const { profiles, currentId, selectProfile } = useStore()
  const me = profiles.find((p) => p.id === currentId)
  const exit = () => { selectProfile(null); navigate('/') }
  return (
    <header className="apphead">
      <div>
        {date && <div className="date">{date}</div>}
        <h1>{title}</h1>
      </div>
      <div className="head-actions">
        <button className="who-btn" onClick={() => navigate('/records')} aria-label="내 프로필">
          <span className="who" style={{ background: avatarBg(me) }}><Avatar profile={me} /></span>
        </button>
        <button className="head-exit" onClick={exit} aria-label="프로필 전환"><IconExit /></button>
      </div>
    </header>
  )
}
