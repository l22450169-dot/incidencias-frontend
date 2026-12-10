import { Navigate, Outlet } from 'react-router'
import { useAuth } from './context/UseAuthContext'

function ProtectedRoute({ roles }) {
  const { user, isLoading, isAuthenticated } = useAuth()

  if (isLoading) {
    return <h1 className="p-6 text-slate-600">Cargando...</h1>
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  if (roles && !roles.includes(user.Rol)) {
    return <Navigate to="/crear-reporte" replace />
  }

  return <Outlet />
}

export default ProtectedRoute