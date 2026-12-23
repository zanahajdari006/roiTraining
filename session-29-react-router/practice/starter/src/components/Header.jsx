import { useMovies } from '../context/MovieContext';

function Header() {
  const { movies } = useMovies();
  const watched = movies.filter((movie) => movie.watched).length;

  return (
    <>
      <h1>Movie Night</h1>
      <p className="movie-stats">{movies.length} movies · {watched} watched</p>
      {/* Task 2: add a <nav> with two NavLinks, Home (/) and Movies (/movies). */}
    </>
  );
}

export default Header;
