// Session 30 · Practice solution: tasks 1, 3 and 4
import { Navigate, Routes, Route } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { MovieProvider } from './context/MovieContext';
import Header from './components/Header';
import RequireAuth from './components/RequireAuth';
import RequireRole from './components/RequireRole';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import MoviesPage from './pages/MoviesPage';
import MoviePage from './pages/MoviePage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <main className="app">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            {/* Task 1: an old address */}
            <Route path="/films" element={<Navigate to="/movies" replace />} />

            {/* Task 3: only for logged-in users */}
            <Route element={<RequireAuth />}>
              <Route path="/movies" element={<MoviesPage />}>
                <Route index element={<p className="empty">Pick a movie.</p>} />
                <Route path=":movieId" element={<MoviePage />} />
              </Route>

              {/* Task 4: only for admins */}
              <Route element={<RequireRole role="admin" />}>
                <Route path="/admin" element={<AdminPage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </MovieProvider>
    </AuthProvider>
  );
}

export default App;
