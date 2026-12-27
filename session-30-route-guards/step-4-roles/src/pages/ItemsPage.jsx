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
