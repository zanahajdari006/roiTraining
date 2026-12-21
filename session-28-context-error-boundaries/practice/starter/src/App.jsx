// Session 28 · Practice starter: Movie Night still uses props to pass state and actions.
import MovieList from './components/MovieList';
import ErrorDemo from './components/ErrorDemo';
import './App.css';

function App() {
  return (
    <main className="app">
      <h1>Movie Night</h1>
      <MovieList />
      <ErrorDemo />
    </main>
  );
}

export default App;
