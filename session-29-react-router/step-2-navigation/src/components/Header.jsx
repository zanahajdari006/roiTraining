// Session 29 · Step 2 (slide 10): NavLink is a Link that knows when its page is open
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

// Try it: change <NavLink to="/items"> to <a href="/items">, and its closing tag too.
// Add an item, go to Home, then click Items. Expected: the page reloads and your new item is gone.
// The browser started the whole app again, so the state in ShoppingProvider started again too.
