// Session 29 · Step 1 (slide 9): one Route for each page
import { Routes, Route } from 'react-router';
import { ShoppingProvider } from './context/ShoppingContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ItemsPage from './pages/ItemsPage';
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </ShoppingProvider>
  );
}

export default App;

// Try it: type /items, then /pizza after localhost:5173 in the address bar.
