// Session 26 · Step 3 (slide 11): validation and submission
import { Component } from 'react';

class AddItemForm extends Component {
  constructor(props) {
    super(props);
    // errors holds one message per field that has a problem. Empty object = no problems.
    this.state = { name: '', quantity: 1, errors: {} };
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  // Checks the form and gives back an object of error messages
  validate() {
    const errors = {};
    const name = this.state.name.trim(); // trim() removes spaces at the start and end
    const quantity = Number(this.state.quantity); // inputs give text: "3", not 3

    if (name === '') {
      errors.name = 'Type the name of an item.';
    } else {
      // A rule HTML can't check for us: is it on the list already?
      const alreadyThere = this.props.items.find(
        (item) => item.name.toLowerCase() === name.toLowerCase()
      );
      if (alreadyThere) {
        errors.name = name + ' is already on your list.';
      }
    }

    if (quantity < 1 || quantity > 20) {
      errors.quantity = 'Quantity must be from 1 to 20.';
    }

    return errors;
  }

  handleSubmit = (event) => {
    event.preventDefault(); // stop the browser reloading the page

    const errors = this.validate();
    if (errors.name || errors.quantity) {
      this.setState({ errors: errors });
      return; // stop here: nothing gets added
    }

    // Valid: hand the data up to the list, then empty the form
    this.props.onAdd(this.state.name.trim(), Number(this.state.quantity));
    this.setState({ name: '', quantity: 1, errors: {} });
  };

  render() {
    const errors = this.state.errors;

    return (
      // onSubmit on the form, not onClick on the button: pressing Enter submits too
      <form className="add-form" onSubmit={this.handleSubmit}>
        <label>
          Item
          <input name="name" value={this.state.name} onChange={this.handleChange} />
        </label>
        {errors.name && <p className="error">{errors.name}</p>}

        <label>
          Quantity
          <input
            type="number"
            name="quantity"
            value={this.state.quantity}
            onChange={this.handleChange}
          />
        </label>
        {errors.quantity && <p className="error">{errors.quantity}</p>}

        <button>Add</button>
      </form>
    );
  }
}

export default AddItemForm;

// Try it: click Add with the Item box empty, then type "milk" (lower case) and click Add.
// Expected: "Type the name of an item.", then "milk is already on your list."
// Type Eggs with quantity 0: the quantity message. Quantity 12: Eggs joins the list and the form empties.
