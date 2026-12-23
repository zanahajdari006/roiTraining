// Session 29 · Practice solution: task 3, and the bonus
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

  // Bonus: remove the movie, then go back to the list
  function handleRemove() {
    removeMovie(movie.id);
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
