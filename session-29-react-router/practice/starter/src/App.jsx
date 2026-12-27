// Session 29 · Practice starter: Movie Night, one screen and one URL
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
        {/* Task 1: replace <MoviesPage /> with Routes and three Route elements:
            "/" shows HomePage, "/movies" shows MoviesPage, "*" shows NotFoundPage. */}
        <MoviesPage />
        {/* Task 3: add a route with a parameter, movieId, that shows MoviePage. */}
        {/* Task 4: move that route inside the /movies route, and add an index route. */}
      </main>
    </MovieProvider>
  );
}

export default App;
