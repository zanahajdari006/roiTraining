import { useState } from 'react';
import { useMovies } from '../context/MovieContext';
import MovieCard from './MovieCard';
import AddMovieForm from './AddMovieForm';

const filters = ['All', 'To watch', 'Watched'];

function MovieList() {
  const { movies } = useMovies();
  const [filter, setFilter] = useState('All');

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
          {visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </ul>
      )}
      <AddMovieForm />
    </section>
  );
}

export default MovieList;
