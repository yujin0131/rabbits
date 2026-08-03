import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { Avatar, avatarBg } from '../components/Avatar.jsx'
import { IconExit, IconChevron } from '../components/Icons.jsx'

export default function Records() {
  const navigate = useNavigate()
  const { profiles, health, currentId, selectProfile } = useStore()
  const me = profiles.find((p) => p.id === currentId) || profiles[0]
  const myRecords = (health?.records || []).filter((r) => r.profileId === me?.id)
  const exit = () => { selectProfile(null); navigate('/') }

  return (
    <div className="feed-scroll">
      <div className="feed-top">
        <span className="feed-heading">내 프로필</span>
        <button className="head-exit" onClick={exit} aria-label="프로필 전환"><IconExit /></button>
      </div>

      <div className="prof-head">
        <span className="prof-av" style={{ background: me?.photo ? 'transparent' : me?.bg || 'var(--line)' }}>
          {me && <Avatar profile={me} />}
        </span>
        <div className="prof-meta">
          <div className="prof-name">{me?.name}</div>
          <div className="prof-stat">건강 기록 {myRecords.length}회</div>
        </div>
        <button className="prof-edit" onClick={() => me && navigate(`/profile/${me.id}`)}>프로필 편집</button>
      </div>

      <div className="card pad" style={{ marginTop: 8 }}>
        <div className="nas-list">
          <button className="nas-row" onClick={() => navigate('/health')}>
            <span className="nas-body">
              <span className="nas-name">내 건강 기록</span>
              <span className="nas-sub">검진 수치와 추이 그래프 보기</span>
            </span>
            <IconChevron />
          </button>
          <button className="nas-row" onClick={() => navigate('/nas')}>
            <span className="nas-body">
              <span className="nas-name">NAS 폴더</span>
              <span className="nas-sub">가족 저장소 열기</span>
            </span>
            <IconChevron />
          </button>
        </div>
      </div>
    </div>
  )
}
