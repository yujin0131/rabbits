import { NavLink } from 'react-router-dom'
import { IconPhoto, IconCalendar, IconCart, IconMeal, IconUser } from './Icons.jsx'

const TABS = [
  { to: '/home', label: '스토리', Icon: IconPhoto },
  { to: '/calendar', label: '캘린더', Icon: IconCalendar },
  { to: '/shopping', label: '장보기', Icon: IconCart },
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
