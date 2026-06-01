import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './views/Home/Home.jsx'
import Login from './views/Login/Login.jsx'
import Register from './views/Register/Register.jsx'
import SearchResults from './views/SearchResults/SearchResults.jsx'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
