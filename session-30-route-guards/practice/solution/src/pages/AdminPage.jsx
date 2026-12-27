import { useMovies } from '../context/MovieContext';

function AdminPage() {
  const { movies, removeMovie } = useMovies();
  const watchedMovies = movies.filter((movie) => movie.watched);

  function handleClear() {
    watchedMovies.forEach((movie) => removeMovie(movie.id));
  }

  return (
    <section>
      <h2>Admin</h2>
      <p>{movies.length} movies, {watchedMovies.length} watched</p>
      <button onClick={handleClear}>Remove watched movies</button>
    </section>
  );
}

export default AdminPage;
