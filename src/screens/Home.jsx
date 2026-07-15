import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { PostCard } from '../components/Post.jsx'
import { IconExit } from '../components/Icons.jsx'

export default function Home() {
  const navigate = useNavigate()
  const { profiles, photos, currentId, selectProfile, toggleLike, addComment, removeComment, removePhoto } = useStore()
  const exit = () => { selectProfile(null); navigate('/') }

  return (
    <div className="feed-scroll">
      <div className="feed-top">
        <span className="feed-mark">rabbits<span className="dot">.</span></span>
        <button className="head-exit" onClick={exit} aria-label="프로필 전환"><IconExit /></button>
      </div>

      {photos.length === 0 ? (
        <div className="empty" style={{ padding: '56px 24px' }}>아직 게시글이 없어요.<br />내 프로필에서 첫 글을 남겨보세요.</div>
      ) : (
        <div className="feed-list">
          {photos.map((p) => (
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
    </div>
  )
}
