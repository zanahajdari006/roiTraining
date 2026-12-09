// Session 26 · Step 1 (slide 9): why keys matter
import { Component } from 'react';

class KeyDemo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      guests: [
        { id: 1, name: 'Arta' },
        { id: 2, name: 'Blerim' },
        { id: 3, name: 'Drita' },
      ],
    };
  }

  addToTop = () => {
    const newGuest = { id: Date.now(), name: 'Erion' };
    // The new guest goes FIRST, so everyone else moves down one place
    this.setState({ guests: [newGuest, ...this.state.guests] });
  };

  render() {
    return (
      <div className="key-demo">
        <h2>Dinner guests</h2>
        <ul>
          {this.state.guests.map((guest) => (
            // A stable key: the guest's own id, the same on every render
            <li key={guest.id}>
              <span>{guest.name}</span>
              <input placeholder="Note, e.g. vegetarian" />
            </li>
          ))}
        </ul>
        <button onClick={this.addToTop}>Add Erion to the top</button>
      </div>
    );
  }
}

export default KeyDemo;

// Try it: change the map to (guest, index) and the key to key={index}.
// Type "vegetarian" next to Arta, then click Add Erion to the top.
// Expected: the note jumps to Erion. With key={guest.id} it stays with Arta.
