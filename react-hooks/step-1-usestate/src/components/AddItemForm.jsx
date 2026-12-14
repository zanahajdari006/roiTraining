// Session 27 · Step 1 (slide 9): the same form as a function component, with useState
import { useState } from 'react';

function AddItemForm(props) {
  // One useState for each piece of state.
  // useState gives back two things: the value now, and a function that changes it.
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState({});

  // A plain function inside the component: no this, so nothing to bind
  function validate() {
    const newErrors = {};
    const trimmedName = name.trim(); // trim() removes spaces at the start and end
    const amount = Number(quantity); // inputs give text: "3", not 3

    if (trimmedName === '') {
      newErrors.name = 'Type the name of an item.';
    } else {
      // A rule HTML can't check for us: is it on the list already?
      const alreadyThere = props.items.find(
        (item) => item.name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (alreadyThere) {
        newErrors.name = trimmedName + ' is already on your list.';
      }
    }

    if (amount < 1 || amount > 20) {
      newErrors.quantity = 'Quantity must be from 1 to 20.';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser reloading the page

    const newErrors = validate();
    if (newErrors.name || newErrors.quantity) {
      setErrors(newErrors);
      return; // stop here: nothing gets added
    }

    // Valid: hand the data up to the list, then empty the form
    props.onAdd(name.trim(), Number(quantity));
    setName('');
    setQuantity(1);
    setErrors({});
  }

  return (
    // The same JSX as before, with this.state.name → name and this.handleSubmit → handleSubmit
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Item
        <input name="name" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}

      <label>
        Quantity
        <input
          type="number"
          name="quantity"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
      </label>
      {errors.quantity && <p className="error">{errors.quantity}</p>}

      <button>Add</button>
    </form>
  );
}

export default AddItemForm;

// Try it 1: the same tests as Session 26. Empty → "Type the name of an item.", "milk" →
// "milk is already on your list.", Eggs with 0 → the quantity message, Eggs with 12 → added.
// Try it 2: put console.log('AddItemForm drew. name is', name) just above the return, then type Eggs.
// Expected: new lines for every key press. Each setName draws the form again, and name has the new text.
// Each line shows up twice: in development, StrictMode draws every component twice to catch mistakes.
