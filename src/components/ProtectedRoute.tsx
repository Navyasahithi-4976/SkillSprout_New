import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

type ProtectedRouteProps = {
  children: React.ReactNode;
  requiredRole?: 'student' | 'teacher' | 'admin';
};

export const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  console.log('ProtectedRoute - Auth State:', { isAuthenticated, user, isLoading, requiredRole });

  if (isLoading) {
    console.log('ProtectedRoute - Loading auth state...');
    return <div>Loading...</div>; // Or a loading spinner
  }

  if (!isAuthenticated) {
    console.log('ProtectedRoute - User not authenticated, redirecting to login');
    // Redirect to login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if the user has the required role if specified
  if (requiredRole && user?.role !== requiredRole) {
    console.log(`ProtectedRoute - User role '${user?.role}' does not match required role '${requiredRole}'`);
    // Redirect to home or unauthorized page
    return <Navigate to="/" replace />;
  }

  console.log('ProtectedRoute - Rendering protected content for role:', user?.role);
  return <>{children}</>;
};
