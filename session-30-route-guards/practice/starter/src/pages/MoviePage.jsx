import { Link, useNavigate, useParams } from 'react-router';
import { useMovies } from '../context/MovieContext';

function MoviePage() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { movies, removeMovie } = useMovies();
  const movie = movies.find((movie) => movie.id === Number(movieId));

  if (!movie) {
    return (
      <section className="detail">
        <h2>No such movie</h2>
        <Link to="/movies">Back to the movies</Link>
      </section>
    );
  }

  function handleRemove() {
    removeMovie(movie.id);
    // Task 1: remove a movie, then press Back. Fix it with replace.
    navigate('/movies');
  }

  return (
    <section className="detail">
      <h2>{movie.title}</h2>
      {movie.year && <p>Year: {movie.year}</p>}
      <p>{movie.watched ? 'Watched' : 'Still to watch'}</p>
      <button onClick={handleRemove}>Remove</button>
      <p>
        <Link to="/movies">Close</Link>
      </p>
    </section>
  );
}

export default MoviePage;
