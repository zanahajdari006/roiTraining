// Session 29 · Step 3 (slide 11): the name is now a link to the item's own page
import { Link } from 'react-router';

function Item({ item, onToggle, onRemove }) {
  return (
    <li className={item.bought ? 'item bought' : 'item'}>
      <span>
        <Link to={'/items/' + item.id}>{item.name}</Link>
      </span>
      <span className="quantity">x{item.quantity}</span>
      <button onClick={onToggle}>{item.bought ? 'Undo' : 'Got it'}</button>
      <button onClick={onRemove}>Remove</button>
    </li>
  );
}

export default Item;
