// Session 30 · Step 4 (slide 12): the second guard. RequireAuth has already checked that there is a user.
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
