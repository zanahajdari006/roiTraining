// Session 29 · Step 3 (slide 11): one route for every item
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
          <Route path="/items" element={<ItemsPage />} />
          {/* :itemId is a parameter: it matches /items/1, /items/2, and so on */}
          <Route path="/items/:itemId" element={<ItemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </ShoppingProvider>
  );
}

export default App;
