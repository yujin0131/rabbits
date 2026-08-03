const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const IconHome = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><path d="M4 11l8-7 8 7M6 10v9h12v-9" /></svg>
)
export const IconCalendar = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 2.5v4M16 2.5v4" /></svg>
)
export const IconCart = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><path d="M4 5h2l1.5 11.5A1.5 1.5 0 0 0 9 18h8.5a1.5 1.5 0 0 0 1.5-1.2L20.5 8H7" /><circle cx="9.5" cy="21" r="1" /><circle cx="17.5" cy="21" r="1" /></svg>
)
export const IconMeal = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><path d="M4 3v7a3 3 0 0 0 6 0V3M7 10v11M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9" /></svg>
)
export const IconChevron = (p) => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...S} strokeWidth="2" {...p}><path d="M9 6l6 6-6 6" /></svg>
)
export const IconChevronLeft = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} strokeWidth="2" {...p}><path d="M15 6l-6 6 6 6" /></svg>
)
export const IconPlus = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} strokeWidth="2.2" {...p}><path d="M12 5v14M5 12h14" /></svg>
)
export const IconCheck = (p) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12l5 5L20 6" /></svg>
)
export const IconCamera = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} {...p}><path d="M4 8h3l1.5-2h7L16 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.2" /></svg>
)
export const IconUpload = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...S} {...p}><path d="M12 16V4M8 8l4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
)
export const IconTrash = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} {...p}><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></svg>
)
export const IconPencil = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} {...p}><path d="M4 20h4L20 8l-4-4L4 16v4ZM14.5 5.5l4 4" /></svg>
)
export const IconPhoto = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><rect x="3" y="4.5" width="18" height="15" rx="2.5" /><circle cx="8.5" cy="9.5" r="1.6" /><path d="M4 17l4.5-4.5 3.5 3.5 3-3L20 16.5" /></svg>
)
export const IconFolder = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.2h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" /></svg>
)
export const IconYoutube = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...p}><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8Z" fill="currentColor" /><path d="M10 15.2 15 12l-5-3.2z" fill="var(--surface)" /></svg>
)
export const IconPlay = (p) => (
  <svg width="12" height="12" viewBox="0 0 10 10" fill="#fff" {...p}><path d="M2 1l6 4-6 4z" /></svg>
)
export const IconHeart = ({ filled, ...p }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20s-7-4.5-9.2-9C1.4 8 2.8 5 5.8 5c2 0 3.2 1.3 4.2 2.6C11 6.3 12.2 5 14.2 5c3 0 4.4 3 3 6-2.2 4.5-9.2 9-9.2 9Z" /></svg>
)
export const IconHealth = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><path d="M3 12h4l2-5 3 10 2.5-7 1.5 2H21" /></svg>
)
export const IconExit = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...S} {...p}><path d="M14 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" /><path d="M10 12H3M6 8l-3 4 3 4" /></svg>
)
export const IconClose = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...S} strokeWidth="2" {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
)
export const IconLock = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M7.5 10.5V7.7a4.5 4.5 0 0 1 9 0v2.8" />
    <rect x="4.2" y="10.5" width="15.6" height="10.3" rx="3" fill="currentColor" stroke="none" />
  </svg>
)
export const IconUser = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c0-3.8 3.4-5.8 7.5-5.8s7.5 2 7.5 5.8" /></svg>
)
export const IconComment = (p) => (
  <svg width="24" height="24" viewBox="0 0 24 24" {...S} {...p}><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" /></svg>
)
