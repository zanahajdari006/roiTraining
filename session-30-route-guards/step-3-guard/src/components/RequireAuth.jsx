// Session 30 · Step 3 (slide 11): the guard. It stands in front of the pages inside it.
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

// Try it: take replace away, log out, click Items, then press the browser's Back button.
// Expected: you can't leave the login page. Back opens /items, and the guard sends you to /login again.
