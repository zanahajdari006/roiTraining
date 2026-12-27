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
        {/* Task 4: show this link only if there is a user and the role is 'admin'. */}
        <NavLink to="/admin">Admin</NavLink>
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
