import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ allowedRoles, children }) {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(auth.role)) return <Navigate to="/login" />;
  return children;
}
