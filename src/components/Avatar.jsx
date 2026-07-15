import { Character } from './Characters.jsx'

export function Avatar({ profile, className = 'char' }) {
  if (!profile) return null
  if (profile.photo) {
    return <img className={className} src={profile.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  }
  return <Character id={profile.character} className={className} />
}

export const avatarBg = (profile) => (profile?.photo ? 'transparent' : profile?.bg || '#EEE')
