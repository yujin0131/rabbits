import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { TabBar } from './TabBar.jsx'

export function AppLayout() {
  const { currentId } = useStore()
  if (!currentId) return <Navigate to="/" replace />
  return (
    <div className="app">
      <Outlet />
      <TabBar />
    </div>
  )
}
