// Session 29 · Step 3 (slide 11): one component shows any item. The URL says which one.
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
    navigate('/items'); // go to another page from code, after an action
  }

  return (
    <section className="detail">
      <h2>{item.name}</h2>
      <p>Quantity: {item.quantity}</p>
      <p>{item.bought ? 'In the basket' : 'Still to buy'}</p>
      <button onClick={() => toggleBought(item.id)}>{item.bought ? 'Undo' : 'Got it'}</button>
      <button onClick={handleRemove}>Remove</button>
      <p>
        <Link to="/items">Back to the list</Link>
      </p>
    </section>
  );
}

export default ItemPage;

// Try it: remove Number() and leave only itemId. Expected: every item says "No such item",
// because 1 === '1' is false. Put Number() back.
