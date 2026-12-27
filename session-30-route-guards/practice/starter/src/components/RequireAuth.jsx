// Task 3: the guard for logged-in users.
import { Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';

function RequireAuth() {
  const { user } = useAuth();

  // TODO: if there is no user, return a <Navigate> to /login, with replace.
  // TODO: then send the address the visitor asked for: state={{ from: location.pathname }}
  //       location comes from useLocation().

  return <Outlet />;
}

export default RequireAuth;
