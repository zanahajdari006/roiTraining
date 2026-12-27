// Task 3: show the movie from the URL.
import { useMovies } from '../context/MovieContext';

function MoviePage() {
  const { movies } = useMovies();

  // TODO: get movieId from useParams()
  // TODO: find the movie. Remember that the id in the URL is text.
  // TODO: if there is no such movie, return a short message.

  return (
    <section className="detail">
      <h2>Movie details</h2>
      {/* TODO: show the title, the year, and whether it is watched */}
      {/* Bonus: a Remove button that removes the movie, then goes to /movies with useNavigate() */}
    </section>
  );
}

export default MoviePage;
