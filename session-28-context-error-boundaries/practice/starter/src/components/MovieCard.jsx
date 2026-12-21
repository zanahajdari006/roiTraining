function MovieCard({ movie, onToggle, onRemove }) {
  return (
    <li className={movie.watched ? 'movie watched' : 'movie'}>
      <span>{movie.title} {movie.year && `(${movie.year})`}</span>
      <button onClick={onToggle}>{movie.watched ? 'Unwatch' : 'Watched it'}</button>
      <button onClick={onRemove}>Remove</button>
    </li>
  );
}

export default MovieCard;
