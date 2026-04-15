import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { ExplorerPage } from './pages/ExplorerPage'
import { LoginPage } from './pages/LoginPage'

function ProtectedRoute() {
  const { user } = useAuth()

  return user ? <ExplorerPage /> : <Navigate to="/login" replace />
}

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route path="/" element={<ProtectedRoute />} />
      <Route
        path="*"
        element={<Navigate to={user ? '/' : '/login'} replace />}
      />
    </Routes>
  )
}

export default App
