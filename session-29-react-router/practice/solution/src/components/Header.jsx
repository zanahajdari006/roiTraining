// Session 29 · Practice solution: task 2
import { NavLink } from 'react-router';
import { useMovies } from '../context/MovieContext';

function Header() {
  const { movies } = useMovies();
  const watched = movies.filter((movie) => movie.watched).length;

  return (
    <>
      <h1>Movie Night</h1>
      <p className="movie-stats">{movies.length} movies · {watched} watched</p>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>
      </nav>
    </>
  );
}

export default Header;
