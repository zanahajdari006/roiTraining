// Session 30 · Step 2 (slide 10): AuthProvider around the app, and a login page
import { Navigate, Routes, Route } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { ShoppingProvider } from './context/ShoppingContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ItemsPage from './pages/ItemsPage';
import ItemPage from './pages/ItemPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <ShoppingProvider>
        <div className="app">
          <Header title="Shopping List" />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/items" element={<ItemsPage />}>
              <Route index element={<p className="empty">Pick an item to see its details.</p>} />
              <Route path=":itemId" element={<ItemPage />} />
            </Route>
            <Route path="/list" element={<Navigate to="/items" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </ShoppingProvider>
    </AuthProvider>
  );
}

export default App;
