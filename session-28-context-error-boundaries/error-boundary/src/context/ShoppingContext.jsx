// Session 28 · Step 4: make one shared place for the list and its actions.
import { createContext, useState } from 'react';

// createContext makes the channel that provider and consumers share.
export const ShoppingContext = createContext(null);

const startingItems = [
  { id: 1, name: 'Milk', quantity: 1, bought: false },
  { id: 2, name: 'Bread', quantity: 2, bought: false },
  { id: 3, name: 'Apples', quantity: 4, bought: true },
];

export function ShoppingProvider({ children }) {
  // State lives above the components that need it.
  const [items, setItems] = useState(startingItems);

  function addItem(name, quantity) {
    const newItem = { id: Date.now(), name, quantity, bought: false };
    setItems((currentItems) => [...currentItems, newItem]);
  }

  function toggleBought(id) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  }

  function removeItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  const value = { items, addItem, toggleBought, removeItem };

  // Every component inside this provider can read the same value.
  return <ShoppingContext value={value}>{children}</ShoppingContext>;
}
