// Session 29 · Step 4 (slide 12): the parent page. Outlet is the place where the child route is drawn.
import { Outlet } from 'react-router';
import ItemList from '../components/ItemList';

function ItemsPage() {
  return (
    <div className="split">
      <ItemList />
      <Outlet />
    </div>
  );
}

export default ItemsPage;

// Try it: delete <Outlet /> and click an item. Expected: the URL changes, but no details appear.
// The child route matches, and it has nowhere to be drawn. Put <Outlet /> back.
