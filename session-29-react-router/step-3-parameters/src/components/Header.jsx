// Session 29 · Header, as in step 2
import { useContext } from 'react';
import { NavLink } from 'react-router';
import { ShoppingContext } from '../context/ShoppingContext';

function Header({ title }) {
  const { items } = useContext(ShoppingContext);
  const toBuy = items.filter((item) => !item.bought).length;

  return (
    <>
      <header className="list-header">
        <h1>{title}</h1>
        <p>{toBuy} still to buy</p>
      </header>

      {/* NavLink adds class="active" by itself. The style is in App.css: nav a.active */}
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/items">Items</NavLink>
      </nav>
    </>
  );
}

export default Header;
