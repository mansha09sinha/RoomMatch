import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false, ownerOrAdmin = false }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="flex justify-center mt-20">Loading...</div>;

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/explore" />;
  }

  if (ownerOrAdmin && user.role !== 'owner' && user.role !== 'admin') {
    return <Navigate to="/explore" />;
  }

  return children;
};

export default ProtectedRoute;
