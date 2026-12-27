// Session 29 · Practice solution: task 4
import { Outlet } from 'react-router';
import MovieList from '../components/MovieList';

function MoviesPage() {
  return (
    <div className="split">
      <MovieList />
      <Outlet />
    </div>
  );
}

export default MoviesPage;
