// Session 28 · Practice solution: shared movie data and actions.
import { createContext, useContext, useState } from 'react';

const MovieContext = createContext(null);

const startingMovies = [
  { id: 1, title: 'Spirited Away', year: 2001, watched: false },
  { id: 2, title: 'Inception', year: 2010, watched: false },
  { id: 3, title: 'Coco', year: 2017, watched: true },
];

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState(startingMovies);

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

  const value = { movies, addMovie, toggleWatched, removeMovie };
  return <MovieContext value={value}>{children}</MovieContext>;
}

// A small helper keeps consumers readable and catches a missing provider early.
export function useMovies() {
  const context = useContext(MovieContext);
  if (context === null) {
    throw new Error('useMovies must be used inside a MovieProvider.');
  }
  return context;
}
