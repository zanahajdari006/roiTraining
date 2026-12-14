// Session 26 · Step 2 (slide 10): a controlled form
import { Component } from 'react';

class AddItemForm extends Component {
  constructor(props) {
    super(props);
    // State is the single source of truth: the inputs show what's here
    this.state = { name: '', quantity: 1 };
  }

  // One handler for every input. Each input's name attribute matches a key in state,
  // and [event.target.name] uses that name as the key.
  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  render() {
    return (
      <form className="add-form">
        <label>
          Item
          <input name="name" value={this.state.name} onChange={this.handleChange} />
        </label>

        <label>
          Quantity
          <input
            type="number"
            name="quantity"
            value={this.state.quantity}
            onChange={this.handleChange}
          />
        </label>

        <button>Add</button>

        {/* State changes on every key press, so this line does too */}
        {this.state.name && (
          <p className="preview">
            You're adding {this.state.quantity} × {this.state.name}
          </p>
        )}
      </form>
    );
  }
}

export default AddItemForm;

// Try it 1: delete onChange={this.handleChange} from the Item input and try to type.
// Expected: nothing happens, and the console warns about a value prop with no onChange.
// Try it 2: click Add. Expected: the page reloads and ?name=...&quantity=... appears in
// the address bar. That's the browser's default submit. Step 3 stops it.
