import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './views/Home/Home.jsx'
import Login from './views/Login/Login.jsx'
import Register from './views/Register/Register.jsx'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
