// Session 30 · Step 4 (slide 12): a guard inside a guard. First: logged in? Then: the right role?
import { Navigate, Routes, Route } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { ShoppingProvider } from './context/ShoppingContext';
import Header from './components/Header';
import RequireAuth from './components/RequireAuth';
import RequireRole from './components/RequireRole';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ItemsPage from './pages/ItemsPage';
import ItemPage from './pages/ItemPage';
import AdminPage from './pages/AdminPage';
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

            {/* No path: this route only checks, then draws the matching child in its Outlet */}
            <Route element={<RequireAuth />}>
              <Route path="/items" element={<ItemsPage />}>
                <Route index element={<p className="empty">Pick an item to see its details.</p>} />
                <Route path=":itemId" element={<ItemPage />} />
              </Route>

              <Route element={<RequireRole role="admin" />}>
                <Route path="/admin" element={<AdminPage />} />
              </Route>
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
