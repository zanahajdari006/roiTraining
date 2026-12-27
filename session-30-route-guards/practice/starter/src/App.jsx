// Session 30 · Practice starter: Movie Night has pages and a login form, and everybody can open everything
import { Routes, Route } from 'react-router';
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
            {/* Task 1: add a route for the old address /films that redirects to /movies. */}

            {/* Task 3: put the /movies route, with its children, inside <Route element={<RequireAuth />}>. */}
            <Route path="/movies" element={<MoviesPage />}>
              <Route index element={<p className="empty">Pick a movie.</p>} />
              <Route path=":movieId" element={<MoviePage />} />
            </Route>

            {/* Task 4: move /admin inside the RequireAuth route too, and inside its own
                <Route element={<RequireRole role="admin" />}>. */}
            <Route path="/admin" element={<AdminPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </MovieProvider>
    </AuthProvider>
  );
}

export default App;
