import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import ROUTES from '../../constants/routes'
import Loader from './Loader'

const ProtectedRoute = ({ children, requireProvider = false }) => {
  const { isAuthenticated, loading, isProvider } = useAuth()
  const location = useLocation()

  if (loading) return <Loader type="fullpage" />

  if (!isAuthenticated) {
    return (
      <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
    )
  }

  if (requireProvider && !isProvider) {
    return <Navigate to={ROUTES.HOME} replace />
  }

  return children
}

export default ProtectedRoute