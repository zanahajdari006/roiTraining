// Session 26 · Practice solution (slide 12): tasks 2 to 4, and the bonus
import { Component } from 'react';

class AddMovieForm extends Component {
  constructor(props) {
    super(props);
    this.state = { title: '', year: '', errors: {} };
  }

  // Task 2: one handler for both inputs.
  // Bonus: it also clears the error of the field you're typing in.
  handleChange = (event) => {
    const field = event.target.name;
    this.setState({
      [field]: event.target.value,
      errors: { ...this.state.errors, [field]: '' },
    });
  };

  // Task 3
  validate() {
    const errors = {};
    const title = this.state.title.trim();
    const year = Number(this.state.year);

    if (title === '') {
      errors.title = 'Type a title.';
    } else {
      // Bonus: no duplicate titles
      const alreadyThere = this.props.movies.find(
        (movie) => movie.title.toLowerCase() === title.toLowerCase()
      );
      if (alreadyThere) {
        errors.title = title + ' is already on your list.';
      }
    }

    // The year is optional, but if there is one it must make sense
    if (this.state.year !== '' && (year < 1900 || year > 2026)) {
      errors.year = 'Year must be from 1900 to 2026.';
    }

    return errors;
  }

  // Task 3 and task 4
  handleSubmit = (event) => {
    event.preventDefault();

    const errors = this.validate();
    if (errors.title || errors.year) {
      this.setState({ errors: errors });
      return;
    }

    // An empty year becomes null, so MovieCard shows "year unknown"
    const year = this.state.year === '' ? null : Number(this.state.year);
    this.props.onAdd(this.state.title.trim(), year);
    this.setState({ title: '', year: '', errors: {} });
  };

  render() {
    const errors = this.state.errors;

    return (
      <form className="add-form" onSubmit={this.handleSubmit}>
        <label>
          Title
          <input name="title" value={this.state.title} onChange={this.handleChange} />
        </label>
        {errors.title && <p className="error">{errors.title}</p>}

        <label>
          Year
          <input type="number" name="year" value={this.state.year} onChange={this.handleChange} />
        </label>
        {errors.year && <p className="error">{errors.year}</p>}

        <button>Add movie</button>
      </form>
    );
  }
}

export default AddMovieForm;
