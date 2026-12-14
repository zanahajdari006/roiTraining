// Session 26 · Practice solution (slide 12), including the bonus
import { Component } from 'react';
import MovieCard from './MovieCard';
import EmptyMovies from './EmptyMovies';
import AddMovieForm from './AddMovieForm';

const filters = ['All', 'To watch', 'Watched'];

class MovieList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      movies: [
        { id: 1, title: 'Spirited Away', year: 2001, watched: false },
        { id: 2, title: 'Inception', year: 2010, watched: false },
        { id: 3, title: 'Coco', year: 2017, watched: false },
      ],
      filter: 'All', // Task 1
    };

    // Bound in Session 25, so it can go straight into a prop: onAdd={this.addMovie}
    this.addMovie = this.addMovie.bind(this);
  }

  // Task 4: the form calls this with a checked title and year
  addMovie(title, year) {
    const newMovie = { id: Date.now(), title: title, year: year, watched: false };
    this.setState({ movies: [...this.state.movies, newMovie] });
  }

  toggleWatched = (id) => {
    const updated = this.state.movies.map((movie) =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    );
    this.setState({ movies: updated });
  };

  removeMovie = (id) => {
    const remaining = this.state.movies.filter((movie) => movie.id !== id);
    this.setState({ movies: remaining });
  };

  render() {
    const movies = this.state.movies;
    const watchedCount = movies.filter((movie) => movie.watched).length;

    // Task 1: filter first...
    const visible = movies.filter((movie) => {
      if (this.state.filter === 'To watch') {
        return !movie.watched;
      }
      if (this.state.filter === 'Watched') {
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
              className={this.state.filter === name ? 'active' : ''}
              onClick={() => this.setState({ filter: name })}
            >
              {name}
            </button>
          ))}
        </div>

        {movies.length === 0 ? (
          <EmptyMovies />
        ) : (
          <ul>
            {/* ...then map, with the movie's own id as the key */}
            {visible.map((movie) => (
              <MovieCard
                key={movie.id}
                title={movie.title}
                year={movie.year}
                watched={movie.watched}
                onToggle={() => this.toggleWatched(movie.id)}
                onRemove={() => this.removeMovie(movie.id)}
              />
            ))}
          </ul>
        )}

        <p>{movies.length} movies</p>
        {watchedCount > 0 && <p>You've watched {watchedCount} of them.</p>}

        {/* Task 4: the form replaces the old Add a movie button */}
        <AddMovieForm movies={movies} onAdd={this.addMovie} />
      </section>
    );
  }
}

export default MovieList;
