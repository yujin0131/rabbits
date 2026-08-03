import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout.jsx'
import ProfileSelect from './screens/ProfileSelect.jsx'
import ProfileEdit from './screens/ProfileEdit.jsx'
import Health from './screens/Health.jsx'
import Calendar from './screens/Calendar.jsx'
import Nas from './screens/Nas.jsx'
import Meals from './screens/Meals.jsx'
import Records from './screens/Records.jsx'
import Widget from './screens/Widget.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProfileSelect />} />
      <Route path="/profile/new" element={<ProfileEdit />} />
      <Route path="/profile/:id" element={<ProfileEdit />} />
      <Route path="/widget" element={<Widget />} />
      <Route element={<AppLayout />}>
        <Route path="/health" element={<Health />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/nas" element={<Nas />} />
        <Route path="/meals" element={<Meals />} />
        <Route path="/records" element={<Records />} />
      </Route>
      <Route path="/home" element={<Navigate to="/health" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
