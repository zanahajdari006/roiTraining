// Session 30 · Step 2 (slide 10): the menu knows who is logged in
import { useContext } from 'react';
import { NavLink } from 'react-router';
import { ShoppingContext } from '../context/ShoppingContext';
import { useAuth } from '../context/AuthContext';

function Header({ title }) {
  const { items } = useContext(ShoppingContext);
  const { user, logout } = useAuth();
  const toBuy = items.filter((item) => !item.bought).length;

  return (
    <>
      <header className="list-header">
        <h1>{title}</h1>
        {user && <p>{toBuy} still to buy</p>}
      </header>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/items">Items</NavLink>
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
