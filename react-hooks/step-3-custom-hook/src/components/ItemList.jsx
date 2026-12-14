// Session 27 · Step 3 (slide 11): ItemList loads its items with the custom hook
import { useState, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import Item from './Item';
import EmptyList from './EmptyList';
import AddItemForm from './AddItemForm';
import Suggestions from './Suggestions';

const filters = ['All', 'To buy', 'Bought'];

function ItemList() {
  // One line instead of two useState calls and a useEffect: they moved into useFetch.
  // It gives back what useState does (the value and its setter), then loading and error.
  const [items, setItems, loading, error] = useFetch('/items.json', []);
  const [filter, setFilter] = useState('All');

  // Runs after the first render, then again every time items changes
  useEffect(() => {
    const toBuy = items.filter((item) => !item.bought).length;
    document.title = toBuy + ' to buy'; // the text on the browser tab
  }, [items]);

  // The handlers are plain functions now: no this, nothing to bind
  function addItem(name, quantity) {
    const newItem = { id: Date.now(), name: name, quantity: quantity, bought: false };
    setItems([...items, newItem]);
  }

  function removeItem(id) {
    const remaining = items.filter((item) => item.id !== id);
    setItems(remaining);
  }

  function toggleBought(id) {
    const updated = items.map((item) =>
      item.id === id ? { ...item, bought: !item.bought } : item
    );
    setItems(updated);
  }

  // Every hook is above this line. An early return must come after the last hook.
  if (loading) {
    return <p>Loading items...</p>;
  }

  // New: useFetch catches errors, so we can show a message instead of a blank page
  if (error) {
    return <p className="load-error">{error}</p>;
  }

  const boughtCount = items.filter((item) => item.bought).length;
  const allBought = items.length > 0 && boughtCount === items.length;

  // Filter first, then map (Session 26)
  const visible = items.filter((item) => {
    if (filter === 'To buy') {
      return !item.bought;
    }
    if (filter === 'Bought') {
      return item.bought;
    }
    return true; // All
  });

  return (
    <section>
      <div className="filters">
        {filters.map((name) => (
          <button
            key={name}
            className={filter === name ? 'active' : ''}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <EmptyList />
      ) : (
        <ul>
          {visible.map((item) => (
            <Item
              key={item.id}
              name={item.name}
              quantity={item.quantity}
              bought={item.bought}
              onToggle={() => toggleBought(item.id)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </ul>
      )}

      {boughtCount > 0 && (
        <p>
          {boughtCount} of {items.length} in the basket
        </p>
      )}

      {allBought && <p className="all-done">All done! Time to pay.</p>}

      {/* Data down, events up: the same two props as the form */}
      <Suggestions items={items} onAdd={addItem} />

      {/* Data down (items, for the duplicate check), events up (onAdd) */}
      <AddItemForm items={items} onAdd={addItem} />
    </section>
  );
}

export default ItemList;

// Try it 1: click + Eggs. Expected: Eggs joins the list and leaves "Often bought".
// Remove Bread from the list: Bread comes back to "Often bought".
// Try it 2: change '/items.json' to '/nothing.json' and save. Expected: a red message where the
// list was, not a blank page: Unexpected token '<', "<!doctype "... is not valid JSON.
// Vite answers a file it doesn't have with its own index.html page. That's HTML, not JSON, so
// response.json() throws and useFetch's catch keeps the message. (A real API answers 404, and
// the response.ok check catches that.) Put '/items.json' back.
