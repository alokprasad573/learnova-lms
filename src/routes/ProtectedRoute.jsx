import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoadingState } from '../components/common/EmptyState';

// Require authentication
export const ProtectedRoute = ({ redirectTo = '/login' }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingState message="Authenticating..." />;
  if (!isAuthenticated) return <Navigate to={redirectTo} state={{ from: location }} replace />;
  return <Outlet />;
};

// Require specific role(s)
export const RoleRoute = ({ roles, fallbackTo }) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingState message="Checking permissions..." />;

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  if (!roles.includes(user.role)) {
    const defaultRoutes = { student: '/dashboard', instructor: '/instructor', admin: '/admin' };
    return <Navigate to={fallbackTo || defaultRoutes[user.role] || '/login'} replace />;
  }

  return <Outlet />;
};

// Redirect authenticated users away from auth pages
export const PublicRoute = () => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return <LoadingState message="Loading..." />;

  if (isAuthenticated) {
    const routes = { student: '/dashboard', instructor: '/instructor', admin: '/admin' };
    return <Navigate to={routes[user?.role] || '/dashboard'} replace />;
  }

  return <Outlet />;
};
