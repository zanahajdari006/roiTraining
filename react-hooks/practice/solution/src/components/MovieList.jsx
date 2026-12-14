// Session 27 · Practice solution (slide 12): tasks 2 to 4, and the bonus
import useLocalStorage from '../hooks/useLocalStorage';
import useDocumentTitle from '../hooks/useDocumentTitle';
import MovieCard from './MovieCard';
import EmptyMovies from './EmptyMovies';
import AddMovieForm from './AddMovieForm';

const filters = ['All', 'To watch', 'Watched'];

const startMovies = [
  { id: 1, title: 'Spirited Away', year: 2001, watched: false },
  { id: 2, title: 'Inception', year: 2010, watched: false },
  { id: 3, title: 'Coco', year: 2017, watched: false },
];

function MovieList() {
  // Task 2 used useState here. Task 4: the same pair, but it survives a reload.
  const [movies, setMovies] = useLocalStorage('movies', startMovies);
  // Bonus 1: the filter is remembered too
  const [filter, setFilter] = useLocalStorage('movie-filter', 'All');

  const toWatchCount = movies.filter((movie) => !movie.watched).length;

  // Task 3: the browser tab shows how many are left. Bonus 2 moved the useEffect into this hook.
  useDocumentTitle(toWatchCount + ' to watch');

  // Task 2: plain functions. No bind, no class fields, no this.
  function addMovie(title, year) {
    const newMovie = { id: Date.now(), title: title, year: year, watched: false };
    setMovies([...movies, newMovie]);
  }

  function toggleWatched(id) {
    const updated = movies.map((movie) =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    );
    setMovies(updated);
  }

  function removeMovie(id) {
    const remaining = movies.filter((movie) => movie.id !== id);
    setMovies(remaining);
  }

  const watchedCount = movies.length - toWatchCount;

  // Filter first, then map (Session 26)
  const visible = movies.filter((movie) => {
    if (filter === 'To watch') {
      return !movie.watched;
    }
    if (filter === 'Watched') {
      return movie.watched;
    }
    return true; // All
  });

  return (
    <section>
      <div className="filters">
        {filters.map((name) => (
          <button
            key={name}
            className={filter === name ? 'active' : ''}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {movies.length === 0 ? (
        <EmptyMovies />
      ) : (
        <ul>
          {visible.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              year={movie.year}
              watched={movie.watched}
              onToggle={() => toggleWatched(movie.id)}
              onRemove={() => removeMovie(movie.id)}
            />
          ))}
        </ul>
      )}

      <p>{movies.length} movies</p>
      {watchedCount > 0 && <p>You've watched {watchedCount} of them.</p>}

      {/* addMovie needs no bind: a plain function has no this to lose */}
      <AddMovieForm movies={movies} onAdd={addMovie} />
    </section>
  );
}

export default MovieList;

// Start again with the three movies: F12 → Application → Local storage → delete "movies", then reload.
