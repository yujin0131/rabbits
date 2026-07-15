import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { Avatar } from '../components/Avatar.jsx'
import { PostCard, Compose } from '../components/Post.jsx'
import { IconPlus, IconExit } from '../components/Icons.jsx'

export default function Records() {
  const navigate = useNavigate()
  const { profiles, photos, currentId, selectProfile, toggleLike, addComment, removeComment, removePhoto, uploadPhoto, addPost } = useStore()
  const me = profiles.find((p) => p.id === currentId) || profiles[0]
  const mine = photos.filter((p) => p.by === me?.id)
  const [composing, setComposing] = useState(false)
  const exit = () => { selectProfile(null); navigate('/') }

  return (
    <div className="feed-scroll">
      <div className="feed-top">
        <span className="feed-heading">내 프로필</span>
        <div className="head-actions">
          <button className="feed-new sm" onClick={() => setComposing(true)} aria-label="새 게시글"><IconPlus /></button>
          <button className="head-exit" onClick={exit} aria-label="프로필 전환"><IconExit /></button>
        </div>
      </div>

      <div className="prof-head">
        <span className="prof-av" style={{ background: me?.photo ? 'transparent' : me?.bg || 'var(--line)' }}>
          {me && <Avatar profile={me} />}
        </span>
        <div className="prof-meta">
          <div className="prof-name">{me?.name}</div>
          <div className="prof-stat">게시글 {mine.length}</div>
        </div>
        <button className="prof-edit" onClick={() => me && navigate(`/profile/${me.id}`)}>프로필 편집</button>
      </div>

      {mine.length === 0 ? (
        <div className="empty" style={{ padding: '48px 24px' }}>아직 올린 게시글이 없어요.<br />오른쪽 위 + 로 첫 글을 남겨보세요.</div>
      ) : (
        <div className="feed-list">
          {mine.map((p) => (
            <PostCard
              key={p.id}
              post={p}
              profiles={profiles}
              currentId={currentId}
              onLike={(id) => toggleLike(id, currentId)}
              onComment={(id, t) => addComment(id, currentId, t)}
              onRemoveComment={removeComment}
              onDelete={(id) => { if (window.confirm('이 게시글을 삭제할까요?')) removePhoto(id) }}
            />
          ))}
        </div>
      )}

      {composing && (
        <Compose
          profiles={profiles}
          currentId={currentId}
          onClose={() => setComposing(false)}
          onSubmitText={(caption, by) => addPost(caption, by)}
          onSubmitPhoto={(file, caption, by) => uploadPhoto(file, caption, by)}
        />
      )}
    </div>
  )
}
