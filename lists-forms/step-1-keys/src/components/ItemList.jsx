// Session 26 · Step 1 (slide 9): filter first, then map, with a stable key
import { Component } from 'react';
import Item from './Item';
import EmptyList from './EmptyList';

const quickAdd = ['Eggs', 'Bread', 'Coffee'];
const filters = ['All', 'To buy', 'Bought'];

class ItemList extends Component {
  constructor(props) {
    super(props);
    this.state = { items: [], loading: true, filter: 'All' };
  }

  async componentDidMount() {
    const response = await fetch('/items.json');
    const data = await response.json();
    this.setState({ items: data, loading: false });
  }

  addItem = (name) => {
    const newItem = { id: Date.now(), name: name, quantity: 1, bought: false };
    this.setState({ items: [...this.state.items, newItem] });
  };

  removeItem = (id) => {
    const remaining = this.state.items.filter((item) => item.id !== id);
    this.setState({ items: remaining });
  };

  toggleBought = (id) => {
    const updated = this.state.items.map((item) =>
      item.id === id ? { ...item, bought: !item.bought } : item
    );
    this.setState({ items: updated });
  };

  render() {
    if (this.state.loading) {
      return <p>Loading items...</p>;
    }

    const items = this.state.items;
    const boughtCount = items.filter((item) => item.bought).length;
    const allBought = items.length > 0 && boughtCount === items.length;

    // 1. Filter first: keep only the items the chosen button asks for
    const visible = items.filter((item) => {
      if (this.state.filter === 'To buy') {
        return !item.bought;
      }
      if (this.state.filter === 'Bought') {
        return item.bought;
      }
      return true; // All
    });

    return (
      <section>
        {/* A key can be text: these names are unique and never change */}
        <div className="filters">
          {filters.map((name) => (
            <button
              key={name}
              className={this.state.filter === name ? 'active' : ''}
              onClick={() => this.setState({ filter: name })}
            >
              {name}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <EmptyList />
        ) : (
          <ul>
            {/* 2. ...then map. The key goes on Item, the element map gives back. */}
            {visible.map((item) => (
              <Item
                key={item.id}
                name={item.name}
                quantity={item.quantity}
                bought={item.bought}
                onToggle={() => this.toggleBought(item.id)}
                onRemove={() => this.removeItem(item.id)}
              />
            ))}
          </ul>
        )}

        {boughtCount > 0 && (
          <p>
            {boughtCount} of {items.length} in the basket
          </p>
        )}

        {allBought && <p className="all-done">All done! Time to pay.</p>}

        <div className="quick-add">
          {quickAdd.map((name) => (
            <button key={name} onClick={() => this.addItem(name)}>
              Add {name}
            </button>
          ))}
        </div>
      </section>
    );
  }
}

export default ItemList;

// Try it: delete key={item.id}, save, and open the console (F12).
// Expected: "Each child in a list should have a unique key prop". Put it back.
