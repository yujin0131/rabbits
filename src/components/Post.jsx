import { useRef, useState } from 'react'
import { Avatar } from './Avatar.jsx'
import { Sheet } from './Sheet.jsx'
import { IconHeart, IconTrash, IconUpload } from './Icons.jsx'
import { memberName } from '../lib/colors.js'
import { relativeLabel } from '../lib/date.js'

export function PostCard({ post, profiles, currentId, onLike, onComment, onRemoveComment, onDelete }) {
  const [text, setText] = useState('')
  const author = profiles.find((p) => p.id === post.by)
  const likes = post.likes || []
  const comments = post.comments || []
  const liked = !!currentId && likes.includes(currentId)

  const submit = () => {
    const t = text.trim()
    if (!t) return
    onComment(post.id, t)
    setText('')
  }

  const likeText =
    likes.length === 0
      ? '가장 먼저 좋아요를 눌러보세요'
      : likes.length === 1
        ? `${memberName(profiles, likes[0])}님이 좋아합니다`
        : `${memberName(profiles, likes[0])}님 외 ${likes.length - 1}명이 좋아합니다`

  return (
    <article className="post">
      <header className="post-h">
        <span className="post-av" style={{ background: author?.photo ? 'transparent' : author?.bg || 'var(--line)' }}>
          {author && <Avatar profile={author} />}
        </span>
        <span className="post-who">
          <span className="post-name">{memberName(profiles, post.by) || '가족'}</span>
          <span className="post-time">{relativeLabel(post.date)}</span>
        </span>
        {post.by === currentId && (
          <button className="post-del" onClick={() => onDelete(post.id)} aria-label="삭제"><IconTrash /></button>
        )}
      </header>

      {post.file && (
        <div className="post-media"><img src={`/uploads/${post.file}`} alt={post.caption || ''} loading="lazy" /></div>
      )}
      {post.caption && <div className="post-body">{post.caption}</div>}

      <div className="post-actions">
        <button className={liked ? 'post-like on' : 'post-like'} onClick={() => onLike(post.id)} aria-label="좋아요">
          <IconHeart filled={liked} />
        </button>
        <span className="post-likes">{likeText}</span>
      </div>

      {comments.length > 0 && (
        <ul className="post-comments">
          {comments.map((c) => (
            <li key={c.id} className="pc">
              <span className="pc-t"><b>{memberName(profiles, c.by)}</b> {c.text}</span>
              {(c.by === currentId || post.by === currentId) && (
                <button className="pc-del" onClick={() => onRemoveComment(post.id, c.id)} aria-label="댓글 삭제"><IconTrash /></button>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="pc-add">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="댓글 달기…"
          onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
        />
        <button className="pc-send" disabled={!text.trim()} onClick={submit}>게시</button>
      </div>
    </article>
  )
}

export function Compose({ profiles, currentId, onClose, onSubmitText, onSubmitPhoto }) {
  const fileRef = useRef(null)
  const [caption, setCaption] = useState('')
  const by = currentId ?? profiles[0]?.id
  const [draft, setDraft] = useState(null)
  const [busy, setBusy] = useState(false)

  const onFile = (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setDraft({ file: f, preview: URL.createObjectURL(f) })
  }

  const canPost = !!draft || !!caption.trim()

  const submit = async () => {
    if (!canPost) return
    setBusy(true)
    try {
      if (draft) await onSubmitPhoto(draft.file, caption, by)
      else await onSubmitText(caption, by)
      onClose()
    } catch {
      alert('올리기에 실패했어요. 다시 시도해주세요.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Sheet title="새 게시글" onClose={() => !busy && onClose()}>
      {draft && <div className="photo-preview"><img src={draft.preview} alt="" /></div>}
      <div className="field">
        <textarea
          className="post-input"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="무슨 일이 있었나요?"
          rows={3}
          autoFocus
        />
      </div>
      <button className="upload" onClick={() => fileRef.current?.click()} disabled={busy}>
        <IconUpload /> {draft ? '사진 바꾸기' : '사진 첨부 (선택)'}
      </button>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
      <button className="btn-primary" disabled={!canPost || busy} onClick={submit}>{busy ? '올리는 중…' : '게시하기'}</button>
    </Sheet>
  )
}
