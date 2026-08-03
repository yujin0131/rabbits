import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { Avatar, avatarBg } from '../components/Avatar.jsx'
import { IconPlus, IconLock } from '../components/Icons.jsx'
import { PinPad } from '../components/PinPad.jsx'
import { verifyPin } from '../lib/pin.js'

export default function ProfileSelect() {
  const navigate = useNavigate()
  const { profiles, selectProfile } = useStore()
  const [unlocking, setUnlocking] = useState(null)
  const [error, setError] = useState('')

  const enter = (id) => { selectProfile(id); navigate('/calendar') }

  const pick = (p) => {
    if (p.pin) { setUnlocking(p); setError('') }
    else enter(p.id)
  }

  const trySubmit = (code) => {
    if (verifyPin(code, unlocking.pin)) {
      const id = unlocking.id
      setUnlocking(null)
      enter(id)
    } else {
      setError('PIN이 올바르지 않아요')
    }
  }

  return (
    <div className="profile-screen">
      <div className="brand">rabbits<span className="dot">.</span></div>
      <div className="ttl">프로필을 선택하세요</div>
      <div className="sub">오늘 하루를 함께할 프로필을 골라주세요</div>

      <div className="pgrid">
        {profiles.map((p) => (
          <button key={p.id} className="pcard" onClick={() => pick(p)}>
            <span className="pav-wrap">
              <span className="pav" style={{ background: avatarBg(p) }}>
                <Avatar profile={p} />
              </span>
              {p.pin && <span className="pcard-lock"><IconLock /></span>}
            </span>
            <span className="nm">{p.name}</span>
          </button>
        ))}
        <button className="pcard padd" onClick={() => navigate('/profile/new')}>
          <span className="pav"><IconPlus /></span>
          <span className="nm" style={{ color: 'var(--muted)' }}>프로필 추가</span>
        </button>
      </div>

      {unlocking && (
        <PinPad
          title={`${unlocking.name} 프로필`}
          subtitle="PIN 4자리를 입력하세요"
          error={error}
          onSubmit={trySubmit}
          onCancel={() => { setUnlocking(null); setError('') }}
        />
      )}
    </div>
  )
}
