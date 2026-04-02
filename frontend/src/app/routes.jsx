import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Navbar from '../shared/components/Navbar'
import Login from '../features/auth/Login'
import Register from '../features/auth/Register'
import ItemList from '../features/items/ItemList'
import ItemDetails from '../features/items/ItemDetails'
import ItemForm from '../features/items/ItemForm'
import MyItems from '../features/items/MyItems'
import MyClaims from '../features/claims/MyClaims'

function PrivateRoute({ children }) {
  const { token } = useSelector(s => s.auth)
  return token ? children : <Navigate to="/login" replace />
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/items" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/items" element={<ItemList />} />
        <Route path="/items/:id" element={<ItemDetails />} />
        <Route path="/report" element={<PrivateRoute><ItemForm /></PrivateRoute>} />
        <Route path="/my-items" element={<PrivateRoute><MyItems /></PrivateRoute>} />
        <Route path="/my-claims" element={<PrivateRoute><MyClaims /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
