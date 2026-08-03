import { useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { api } from '../lib/api.js'
import { CHARACTERS, Character } from '../components/Characters.jsx'
import { Avatar } from '../components/Avatar.jsx'
import { IconChevronLeft, IconCamera, IconUpload, IconTrash, IconLock } from '../components/Icons.jsx'
import { PinPad } from '../components/PinPad.jsx'
import { hashPin, verifyPin } from '../lib/pin.js'

const COLORS = ['#FCE4EA', '#FBF0C9', '#DEF0D6', '#DCE7F0', '#FBE0CE', '#F1EBFA', '#E9EAEC', '#F7E6C8']

export default function ProfileEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { profiles, addProfile, updateProfile, removeProfile } = useStore()
  const existing = profiles.find((p) => p.id === id)
  const fileRef = useRef(null)

  const [name, setName] = useState(existing?.name ?? '')
  const [character, setCharacter] = useState(existing?.character ?? 'rabbit')
  const [bg, setBg] = useState(existing?.bg ?? '#FCE4EA')
  const [photo, setPhoto] = useState(existing?.photo ?? null)
  const [folder, setFolder] = useState(existing?.folder ?? '')
  const [nasAccount, setNasAccount] = useState(existing?.nasAccount ?? '')
  const [uploading, setUploading] = useState(false)

  const [pin, setPin] = useState(existing?.pin ?? null)
  const [pinStep, setPinStep] = useState(null)
  const [pinTemp, setPinTemp] = useState('')
  const [pinError, setPinError] = useState('')

  const preview = { name, character, bg, photo }

  const closePin = () => { setPinStep(null); setPinTemp(''); setPinError('') }

  const onPinSubmit = (code) => {
    setPinError('')
    if (pinStep === 'cur-change') {
      if (verifyPin(code, pin)) setPinStep('new1')
      else setPinError('현재 PIN이 올바르지 않아요')
    } else if (pinStep === 'cur-remove') {
      if (verifyPin(code, pin)) { setPin(null); closePin() }
      else setPinError('현재 PIN이 올바르지 않아요')
    } else if (pinStep === 'new1') {
      setPinTemp(code); setPinStep('new2')
    } else if (pinStep === 'new2') {
      if (code === pinTemp) { setPin(hashPin(code)); closePin() }
      else { setPinError('PIN이 일치하지 않아요. 다시 입력하세요'); setPinTemp(''); setPinStep('new1') }
    }
  }

  const pinTitles = {
    'cur-change': ['현재 PIN 입력', '변경하려면 현재 PIN을 입력하세요'],
    'cur-remove': ['현재 PIN 입력', '해제하려면 현재 PIN을 입력하세요'],
    new1: ['새 PIN 입력', '4자리 숫자를 정하세요'],
    new2: ['PIN 확인', '한 번 더 입력하세요'],
  }

  const save = () => {
    const data = { name: name.trim() || '가족', character, bg, photo, folder: folder.trim(), nasAccount: nasAccount.trim(), pin }
    if (existing) updateProfile(existing.id, data)
    else addProfile(data)
    navigate('/')
  }

  const remove = () => {
    if (window.confirm(`'${existing.name}' 프로필을 삭제할까요?`)) {
      removeProfile(existing.id)
      navigate('/')
    }
  }

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading(true)
    try {
      const { url } = await api.uploadImage(file, 'avatars')
      setPhoto(url)
    } catch {
      alert('사진 업로드에 실패했어요. 다시 시도해주세요.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="app">
      <div className="edit-top">
        <button className="back" onClick={() => navigate(-1)} aria-label="뒤로"><IconChevronLeft /></button>
        <span className="h">{existing ? '프로필 편집' : '새 프로필'}</span>
        <button className="save" onClick={save}>저장</button>
      </div>

      <div className="edit-scroll">
        <div className="edit-hero">
          <div className="edit-av" style={{ background: photo ? 'transparent' : bg }}>
            <Avatar profile={preview} />
            {uploading && <div className="edit-av-loading">올리는 중…</div>}
            <button className="cam" onClick={() => fileRef.current?.click()} disabled={uploading} aria-label="사진 올리기"><IconCamera /></button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
        </div>

        <div className="fld-label">이름</div>
        <div className="field">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름을 입력하세요" maxLength={12} />
        </div>

        <div className="fld-label">프로필 잠금</div>
        {pin ? (
          <div className="lock-row">
            <span className="lock-on"><IconLock /> PIN 잠금 켜짐</span>
            <span className="lock-btns">
              <button className="lock-btn" onClick={() => { setPinError(''); setPinStep('cur-change') }}>PIN 변경</button>
              <button className="lock-btn danger" onClick={() => { setPinError(''); setPinStep('cur-remove') }}>잠금 해제</button>
            </span>
          </div>
        ) : (
          <button className="lock-set" onClick={() => { setPinError(''); setPinTemp(''); setPinStep('new1') }}>
            <IconLock /> PIN 잠금 설정
          </button>
        )}
        <div className="fld-hint">잠금을 켜면 이 프로필을 열 때 PIN 4자리를 입력해야 해요. (저장을 눌러야 적용됩니다)</div>

        <div className="fld-label">캐릭터 선택</div>
        <div className="char-grid">
          {CHARACTERS.map((c) => (
            <button
              key={c.id}
              className={!photo && character === c.id ? 'ch-tile sel' : 'ch-tile'}
              style={{ background: c.bg }}
              onClick={() => { setCharacter(c.id); setPhoto(null); setBg(c.bg) }}
              aria-label={c.name}
            >
              <Character id={c.id} />
            </button>
          ))}
        </div>

        <div className="fld-label">배경 색</div>
        <div className="color-row">
          {COLORS.map((c) => (
            <button
              key={c}
              className={!photo && bg === c ? 'cdot sel' : 'cdot'}
              style={{ background: c }}
              onClick={() => { setBg(c); setPhoto(null) }}
              aria-label="배경색"
            />
          ))}
        </div>

        <button className="upload" onClick={() => fileRef.current?.click()} disabled={uploading}>
          <IconUpload /> {uploading ? '올리는 중…' : '직접 사진 올리기'}
        </button>

        <div className="fld-label">저장 폴더 (NAS)</div>
        <div className="field">
          <input value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="예: 딸랑구 (기록 사진이 저장될 폴더)" maxLength={40} />
        </div>
        <div className="fld-hint">기록 탭에서 이 프로필로 올린 사진이 NAS의 이 폴더에 모입니다.</div>

        <div className="fld-label">NAS 로그인 계정</div>
        <div className="field">
          <input value={nasAccount} onChange={(e) => setNasAccount(e.target.value)} placeholder="예: lee_yjin (시놀로지 로그인 아이디)" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={40} />
        </div>
        <div className="fld-hint">NAS 화면에서 이 프로필을 열 때 이 계정으로 자동 로그인하고, 비밀번호만 입력받아요. (비밀번호는 저장하지 않습니다)</div>

        {existing && (
          <button className="btn-danger" onClick={remove}>
            <IconTrash /> 프로필 삭제
          </button>
        )}
      </div>

      {pinStep && (
        <PinPad
          title={pinTitles[pinStep][0]}
          subtitle={pinTitles[pinStep][1]}
          error={pinError}
          onSubmit={onPinSubmit}
          onCancel={closePin}
        />
      )}
    </div>
  )
}
