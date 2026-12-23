import { useState } from 'react';
import { useMovies } from '../context/MovieContext';

function AddMovieForm() {
  const { movies, addMovie } = useMovies();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError('Type a movie title.');
      return;
    }
    if (movies.some((movie) => movie.title.toLowerCase() === cleanTitle.toLowerCase())) {
      setError(cleanTitle + ' is already on your list.');
      return;
    }

    addMovie(cleanTitle);
    setTitle('');
    setError('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Add a movie
        <input value={title} onChange={(event) => { setTitle(event.target.value); setError(''); }} />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button>Add movie</button>
    </form>
  );
}

export default AddMovieForm;
