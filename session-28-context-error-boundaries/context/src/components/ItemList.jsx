// ItemList and AddItemForm get what they need from context, so props don't travel through every layer.
import { useContext, useState } from 'react';
import { ShoppingContext } from '../context/ShoppingContext';
import Item from './Item';
import EmptyList from './EmptyList';
import AddItemForm from './AddItemForm';

const filters = ['All', 'To buy', 'Bought'];

function ItemList() {
  const { items, toggleBought, removeItem } = useContext(ShoppingContext);
  const [filter, setFilter] = useState('All');

  const visibleItems = items.filter((item) => {
    if (filter === 'To buy') return !item.bought;
    if (filter === 'Bought') return item.bought;
    return true;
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
          {visibleItems.map((item) => (
            <Item
              key={item.id}
              item={item}
              onToggle={() => toggleBought(item.id)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </ul>
      )}

      <AddItemForm />
    </section>
  );
}

export default ItemList;

// Try it: add a separate ItemCount component that also calls useContext(ShoppingContext).
// It should show the same count as the Header without receiving an items prop.
