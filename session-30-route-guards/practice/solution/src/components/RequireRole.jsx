// Session 30 · Practice solution: task 4
import { Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';
import NotAllowedPage from '../pages/NotAllowedPage';

function RequireRole({ role }) {
  const { user } = useAuth();

  if (user.role !== role) {
    return <NotAllowedPage />;
  }

  return <Outlet />;
}

export default RequireRole;
