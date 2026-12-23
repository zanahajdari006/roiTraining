import { useMovies } from '../context/MovieContext';

function MovieCard({ movie }) {
  const { toggleWatched, removeMovie } = useMovies();

  return (
    <li className={movie.watched ? 'movie watched' : 'movie'}>
      <span>{movie.title} {movie.year && `(${movie.year})`}</span>
      <button onClick={() => toggleWatched(movie.id)}>
        {movie.watched ? 'Unwatch' : 'Watched it'}
      </button>
      <button onClick={() => removeMovie(movie.id)}>Remove</button>
    </li>
  );
}

export default MovieCard;
