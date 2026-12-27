// Session 30 · Step 1 (slide 9): Remove uses replace
import { useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ShoppingContext } from '../context/ShoppingContext';

function ItemPage() {
  const { itemId } = useParams(); // the name after the : in the path
  const navigate = useNavigate();
  const { items, toggleBought, removeItem } = useContext(ShoppingContext);

  // Everything in a URL is text, and our ids are numbers
  const item = items.find((item) => item.id === Number(itemId));

  // Anyone can type any address, so there may be no such item
  if (!item) {
    return (
      <section className="detail">
        <h2>No such item</h2>
        <Link to="/items">Back to the list</Link>
      </section>
    );
  }

  function handleRemove() {
    removeItem(item.id);
    // replace: the page of a removed item doesn't stay in the history, so Back can't open it
    navigate('/items', { replace: true });
  }

  return (
    <section className="detail">
      <h2>{item.name}</h2>
      <p>Quantity: {item.quantity}</p>
      <p>{item.bought ? 'In the basket' : 'Still to buy'}</p>
      <button onClick={() => toggleBought(item.id)}>{item.bought ? 'Undo' : 'Got it'}</button>
      <button onClick={handleRemove}>Remove</button>
      <p>
        <Link to="/items">Close</Link>
      </p>
    </section>
  );
}

export default ItemPage;

// Try it: take { replace: true } away, open Bread, press Remove, then press the browser's Back button.
// Expected: "No such item". The page of the removed item is still in the history. Put replace back.
