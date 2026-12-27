// Session 30 · Step 4 (slide 12): only an admin sees this page
import { useContext } from 'react';
import { ShoppingContext } from '../context/ShoppingContext';

function AdminPage() {
  const { items, removeItem } = useContext(ShoppingContext);
  const boughtItems = items.filter((item) => item.bought);

  function handleClear() {
    boughtItems.forEach((item) => removeItem(item.id));
  }

  return (
    <section>
      <h2>Admin</h2>
      <p>{items.length} items on the list, {boughtItems.length} bought</p>
      <button onClick={handleClear}>Remove bought items</button>
    </section>
  );
}

export default AdminPage;
