import { useState } from 'react';

function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onAdd(cleanTitle);
    setTitle('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Add a movie
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <button>Add movie</button>
    </form>
  );
}

export default AddMovieForm;
