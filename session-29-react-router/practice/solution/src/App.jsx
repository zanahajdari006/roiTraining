// Session 29 · Practice solution: tasks 1, 3 and 4
import { Routes, Route } from 'react-router';
import { MovieProvider } from './context/MovieContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import MoviePage from './pages/MoviePage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <MovieProvider>
      <main className="app">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Task 4: the movie route is nested inside the movies route */}
          <Route path="/movies" element={<MoviesPage />}>
            <Route index element={<p className="empty">Pick a movie.</p>} />
            <Route path=":movieId" element={<MoviePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
