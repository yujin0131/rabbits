import { NavLink } from 'react-router-dom'
import { IconHealth, IconCalendar, IconFolder, IconMeal, IconUser } from './Icons.jsx'

const TABS = [
  { to: '/health', label: '건강', Icon: IconHealth },
  { to: '/nas', label: 'NAS', Icon: IconFolder },
  { to: '/calendar', label: '캘린더', Icon: IconCalendar },
  { to: '/meals', label: '식사', Icon: IconMeal },
  { to: '/records', label: '내 프로필', Icon: IconUser },
]

export function TabBar() {
  return (
    <nav className="tabbar">
      {TABS.map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'tab on' : 'tab')}>
          <Icon width="21" height="21" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
