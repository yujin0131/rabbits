import { useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { AppHeader } from '../components/AppHeader.jsx'
import { Avatar, avatarBg } from '../components/Avatar.jsx'
import { Sheet } from '../components/Sheet.jsx'
import { IconChevron } from '../components/Icons.jsx'
import { nasOpenAsUser } from '../lib/nas.js'

export default function Nas() {
  const { profiles } = useStore()
  const [login, setLogin] = useState(null) // 로그인 중인 프로필

  return (
    <div className="screen-scroll">
      <AppHeader date="가족 저장소" title="NAS 폴더" />

      <div className="card pad">
        <div className="nas-list">
          {profiles.map((p) => (
            <button key={p.id} className="nas-row" onClick={() => setLogin(p)}>
              <span className="nas-av" style={{ background: avatarBg(p) }}><Avatar profile={p} /></span>
              <span className="nas-body">
                <span className="nas-name">{p.name}</span>
                <span className="nas-sub">개인 폴더 열기</span>
              </span>
              <IconChevron />
            </button>
          ))}
        </div>
      </div>

      <div className="fld-hint" style={{ padding: '0 4px' }}>
        각자 올린 사진이 NAS의 개인 폴더에 모입니다. 폴더 이름과 로그인 계정은 프로필 편집에서 바꿀 수 있어요.
      </div>

      {login && <NasLogin profile={login} onClose={() => setLogin(null)} />}
    </div>
  )
}

function NasLogin({ profile, onClose }) {
  const [account, setAccount] = useState((profile.nasAccount || profile.folder || '').trim())
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!account.trim()) { setError('로그인 계정을 입력하세요'); return }
    if (!password) { setError('비밀번호를 입력하세요'); return }
    const ok = nasOpenAsUser({ account, password, folder: profile.folder })
    if (!ok) { setError('팝업이 차단됐어요. 이 사이트의 팝업을 허용해주세요.'); return }
    onClose()
  }

  return (
    <Sheet title={`${profile.name} · NAS 접속`} onClose={onClose}>
      <form onSubmit={submit}>
        <div className="field">
          <div className="field-lead">로그인 계정</div>
          <input
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            placeholder="시놀로지 아이디"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
        <div className="field">
          <div className="field-lead">비밀번호</div>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError('') }}
            placeholder="비밀번호"
            autoFocus
          />
        </div>
        {error && <div className="fld-hint" style={{ color: 'var(--danger, #d9534f)' }}>{error}</div>}
        <button type="submit" className="btn-primary">로그인하고 열기</button>
      </form>
      <div className="fld-hint" style={{ marginTop: 10 }}>
        새 창에서 File Station이 열립니다. 비밀번호는 저장되지 않습니다.
      </div>
    </Sheet>
  )
}
