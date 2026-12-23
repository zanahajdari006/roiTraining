// Task 3: make the title a Link to '/movies/' + movie.id
import { useMovies } from '../context/MovieContext';

function MovieCard({ movie }) {
  const { toggleWatched, removeMovie } = useMovies();

  return (
    <li className={movie.watched ? 'movie watched' : 'movie'}>
      <span>{movie.title}</span>
      <button onClick={() => toggleWatched(movie.id)}>
        {movie.watched ? 'Unwatch' : 'Watched it'}
      </button>
      <button onClick={() => removeMovie(movie.id)}>Remove</button>
    </li>
  );
}

export default MovieCard;
