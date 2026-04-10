import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RootPage() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <div className="grid min-h-screen place-items-center text-slate-600">Checking session...</div>
  }

  return <Navigate to={isAuthenticated ? '/dashboard' : '/signin'} replace />
}
