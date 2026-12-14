// Session 27 · Step 2 (slide 10): ItemList as a function component, with useState and useEffect
import { useState, useEffect } from 'react';
import Item from './Item';
import EmptyList from './EmptyList';
import AddItemForm from './AddItemForm';

const filters = ['All', 'To buy', 'Bought'];

function ItemList() {
  // Was: this.state = { items: [], loading: true, filter: 'All' }
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  // Was componentDidMount. The empty [] means: run once, after the first render.
  useEffect(() => {
    // The effect itself can't be async, so it makes an async function and calls it
    async function loadItems() {
      const response = await fetch('/items.json');
      const data = await response.json();
      setItems(data);
      setLoading(false);
    }
    loadItems();
  }, []);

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

      {/* Data down (items, for the duplicate check), events up (onAdd) */}
      <AddItemForm items={items} onAdd={addItem} />
    </section>
  );
}

export default ItemList;

// Try it 1 (the rules of hooks): cut the second useEffect (the tab title) and paste it under the
// if (loading) block. Save. Expected: "Loading items..." then a blank page, and in the console:
// "Rendered more hooks than during the previous render." Move it back above the if.
// Try it 2: open the Network tab (F12) and reload. items.json is there twice: in development,
// StrictMode runs every effect twice to catch mistakes. Now delete the [] at the end of the first
// useEffect and save. Expected: items.json again and again, hundreds of times a second. Every
// setItems draws again, and with no [] the effect runs after every draw. Put the [] back quickly.
