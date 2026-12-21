// Current version: MovieList owns all movie state and passes props down.
// Exercise 2: move movies and actions to MovieContext. Keep the filter in this component.
import { useState } from 'react';
import MovieCard from './MovieCard';
import AddMovieForm from './AddMovieForm';

const startingMovies = [
  { id: 1, title: 'Spirited Away', year: 2001, watched: false },
  { id: 2, title: 'Inception', year: 2010, watched: false },
  { id: 3, title: 'Coco', year: 2017, watched: true },
];
const filters = ['All', 'To watch', 'Watched'];

function MovieList() {
  const [movies, setMovies] = useState(startingMovies);
  const [filter, setFilter] = useState('All');

  function addMovie(title) {
    setMovies((current) => [...current, { id: Date.now(), title, year: null, watched: false }]);
  }
  function toggleWatched(id) {
    setMovies((current) =>
      current.map((movie) => movie.id === id ? { ...movie, watched: !movie.watched } : movie)
    );
  }
  function removeMovie(id) {
    setMovies((current) => current.filter((movie) => movie.id !== id));
  }

  const visibleMovies = movies.filter((movie) => {
    if (filter === 'To watch') return !movie.watched;
    if (filter === 'Watched') return movie.watched;
    return true;
  });

  return (
    <section>
      <div className="filters">
        {filters.map((name) => (
          <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      {movies.length === 0 ? (
        <p className="empty">Add a movie to start your list.</p>
      ) : (
        <ul>
          {visibleMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onToggle={() => toggleWatched(movie.id)}
              onRemove={() => removeMovie(movie.id)}
            />
          ))}
        </ul>
      )}
      <p>{movies.length} movies</p>
      <AddMovieForm onAdd={addMovie} />
    </section>
  );
}

export default MovieList;
