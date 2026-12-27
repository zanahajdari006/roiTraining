// Session 30 · Practice solution: task 3
import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';

function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation(); // the address the visitor asked for

  if (!user) {
    // state travels with the navigation. The login page reads it to send the visitor back.
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
