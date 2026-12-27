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
