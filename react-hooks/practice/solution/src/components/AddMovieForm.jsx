// Session 27 · Practice solution (slide 12): task 1
import { useState } from 'react';

function AddMovieForm(props) {
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [errors, setErrors] = useState({});

  // Session 26's bonus, kept: typing in a field clears that field's error.
  // The setter replaces the whole object, so copy the other errors in with the spread.
  function handleTitleChange(event) {
    setTitle(event.target.value);
    setErrors({ ...errors, title: '' });
  }

  function handleYearChange(event) {
    setYear(event.target.value);
    setErrors({ ...errors, year: '' });
  }

  function validate() {
    const newErrors = {};
    const trimmedTitle = title.trim();
    const yearNumber = Number(year);

    if (trimmedTitle === '') {
      newErrors.title = 'Type a title.';
    } else {
      const alreadyThere = props.movies.find(
        (movie) => movie.title.toLowerCase() === trimmedTitle.toLowerCase()
      );
      if (alreadyThere) {
        newErrors.title = trimmedTitle + ' is already on your list.';
      }
    }

    // The year is optional, but if there is one it must make sense
    if (year !== '' && (yearNumber < 1900 || yearNumber > 2026)) {
      newErrors.year = 'Year must be from 1900 to 2026.';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    if (newErrors.title || newErrors.year) {
      setErrors(newErrors);
      return;
    }

    // An empty year becomes null, so MovieCard shows "year unknown"
    props.onAdd(title.trim(), year === '' ? null : Number(year));
    setTitle('');
    setYear('');
    setErrors({});
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input name="title" value={title} onChange={handleTitleChange} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}

      <label>
        Year
        <input type="number" name="year" value={year} onChange={handleYearChange} />
      </label>
      {errors.year && <p className="error">{errors.year}</p>}

      <button>Add movie</button>
    </form>
  );
}

export default AddMovieForm;
