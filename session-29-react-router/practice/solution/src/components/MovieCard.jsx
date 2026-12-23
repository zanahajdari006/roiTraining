// Session 29 · Practice solution: task 3, the title is a link
import { Link } from 'react-router';
import { useMovies } from '../context/MovieContext';

function MovieCard({ movie }) {
  const { toggleWatched, removeMovie } = useMovies();

  return (
    <li className={movie.watched ? 'movie watched' : 'movie'}>
      <span>
        <Link to={'/movies/' + movie.id}>{movie.title}</Link>
      </span>
      <button onClick={() => toggleWatched(movie.id)}>
        {movie.watched ? 'Unwatch' : 'Watched it'}
      </button>
      <button onClick={() => removeMovie(movie.id)}>Remove</button>
    </li>
  );
}

export default MovieCard;
