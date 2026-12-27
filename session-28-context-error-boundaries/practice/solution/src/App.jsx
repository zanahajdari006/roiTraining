// Session 28 · Practice solution: the provider sits above every consumer.
import { MovieProvider, useMovies } from './context/MovieContext';
import MovieList from './components/MovieList';
import ErrorDemo from './components/ErrorDemo';
import './App.css';

function MovieStats() {
  const { movies } = useMovies();
  const watched = movies.filter((movie) => movie.watched).length;
  return <p className="movie-stats">{movies.length} movies · {watched} watched</p>;
}

function MovieNight() {
  return (
    <main className="app">
      <h1>Movie Night</h1>
      <MovieStats />
      <MovieList />
      <ErrorDemo />
    </main>
  );
}

function App() {
  return (
    <MovieProvider>
      <MovieNight />
    </MovieProvider>
  );
}

export default App;
