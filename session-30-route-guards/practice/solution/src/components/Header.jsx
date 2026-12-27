// Session 30 · Practice solution: task 4, the Admin link is only for admins
import { NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext';

function Header() {
  const { user, logout } = useAuth();

  return (
    <>
      <h1>Movie Night</h1>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>
        {user && user.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        {user ? (
          <button onClick={logout}>Log out {user.name}</button>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </>
  );
}

export default Header;
