// The Header is far away from the state owner in the tree. It reads the context directly.
import { useContext } from 'react';
import { ShoppingContext } from '../context/ShoppingContext';

function Header({ title }) {
  const { items } = useContext(ShoppingContext);
  const toBuy = items.filter((item) => !item.bought).length;

  return (
    <header className="list-header">
      <h1>{title}</h1>
      <p>{toBuy} still to buy</p>
    </header>
  );
}

export default Header;

// Try it: change Header to show the total item count. The count updates when the list changes.
