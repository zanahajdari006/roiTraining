// Session 26 · Practice starter (slide 12): MovieList as Session 25 ended
import { Component } from 'react';
import MovieCard from './MovieCard';
import EmptyMovies from './EmptyMovies';

class MovieList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      movies: [
        { id: 1, title: 'Spirited Away', year: 2001, watched: false },
        { id: 2, title: 'Inception', year: 2010, watched: false },
        { id: 3, title: 'Coco', year: 2017, watched: false },
      ],
    };

    // Bonus: way 1, bind in the constructor, so the button can use onClick={this.addMovie}
    this.addMovie = this.addMovie.bind(this);
  }

  addMovie() {
    const newMovie = { id: Date.now(), title: 'Mystery Movie', watched: false };
    this.setState({ movies: [...this.state.movies, newMovie] });
  }

  // Task 1: way 2, a class field with an arrow function
  toggleWatched = (id) => {
    const updated = this.state.movies.map((movie) =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    );
    this.setState({ movies: updated });
  };

  // Task 3
  removeMovie = (id) => {
    const remaining = this.state.movies.filter((movie) => movie.id !== id);
    this.setState({ movies: remaining });
  };

  render() {
    const movies = this.state.movies;
    const watchedCount = movies.filter((movie) => movie.watched).length;

    return (
      <section>
        {/* Task 4: ? : shows EmptyMovies OR the list */}
        {movies.length === 0 ? (
          <EmptyMovies />
        ) : (
          <ul>
            {movies.map((movie) => (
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

        {/* Task 5: && shows the line OR nothing. "> 0" stops a lonely 0 appearing. */}
        {watchedCount > 0 && <p>You've watched {watchedCount} of them.</p>}

        <button onClick={this.addMovie}>Add a movie</button>
      </section>
    );
  }
}

export default MovieList;
