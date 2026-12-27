import { useContext, useState } from 'react';
import { ShoppingContext } from '../context/ShoppingContext';

function AddItemForm() {
  const { items, addItem } = useContext(ShoppingContext);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    const amount = Number(quantity);

    if (!cleanName) {
      setError('Type the name of an item.');
      return;
    }

    if (items.some((item) => item.name.toLowerCase() === cleanName.toLowerCase())) {
      setError(cleanName + ' is already on your list.');
      return;
    }

    if (amount < 1 || amount > 20) {
      setError('Quantity must be from 1 to 20.');
      return;
    }

    addItem(cleanName, amount);
    setName('');
    setQuantity('1');
    setError('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Item
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        Quantity
        <input
          type="number"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <button>Add item</button>
    </form>
  );
}

export default AddItemForm;
