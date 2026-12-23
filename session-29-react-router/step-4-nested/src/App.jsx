// Session 29 · Step 4 (slide 12): the item route lives inside the items route
import { Routes, Route } from 'react-router';
import { ShoppingProvider } from './context/ShoppingContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ItemsPage from './pages/ItemsPage';
import ItemPage from './pages/ItemPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <ShoppingProvider>
      <div className="app">
        {/* Outside Routes: the header is on every page */}
        <Header title="Shopping List" />

        {/* Routes looks at the URL and draws the Route that matches */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/items" element={<ItemsPage />}>
            {/* index: what to show at /items itself, before anyone picks an item */}
            <Route index element={<p className="empty">Pick an item to see its details.</p>} />
            {/* No slash at the start: a child path continues its parent's path */}
            <Route path=":itemId" element={<ItemPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </ShoppingProvider>
  );
}

export default App;
