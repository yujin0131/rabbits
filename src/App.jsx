import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout.jsx'
import ProfileSelect from './screens/ProfileSelect.jsx'
import ProfileEdit from './screens/ProfileEdit.jsx'
import Home from './screens/Home.jsx'
import Calendar from './screens/Calendar.jsx'
import Shopping from './screens/Shopping.jsx'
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
        <Route path="/home" element={<Home />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/shopping" element={<Shopping />} />
        <Route path="/meals" element={<Meals />} />
        <Route path="/records" element={<Records />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
