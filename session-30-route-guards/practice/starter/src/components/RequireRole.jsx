// Task 4: the guard for one role. App.jsx uses it like this: <RequireRole role="admin" />
import { Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';
import NotAllowedPage from '../pages/NotAllowedPage';

function RequireRole({ role }) {
  const { user } = useAuth();

  // TODO: if the user has a different role, return <NotAllowedPage />.

  return <Outlet />;
}

export default RequireRole;
