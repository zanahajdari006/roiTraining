// Exercise 1: create a context, then move movies and their update functions into this provider.
import { createContext, useContext, useState } from 'react';

export const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([
    { id: 1, title: 'Spirited Away', year: 2001, watched: false },
    { id: 2, title: 'Inception', year: 2010, watched: false },
    { id: 3, title: 'Coco', year: 2017, watched: true },
  ]);

  // TODO: write addMovie(title), toggleWatched(id), and removeMovie(id).
  // TODO: give { movies, addMovie, toggleWatched, removeMovie } to the Provider.
  return <MovieContext value={{ movies, setMovies }}>{children}</MovieContext>;
}

export function useMovies() {
  // TODO: return useContext(MovieContext), with a helpful error if no provider is found.
  return useContext(MovieContext);
}
