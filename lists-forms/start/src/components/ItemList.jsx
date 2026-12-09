// Session 25 · Step 3 (slide 11): conditional rendering driven by state
import { Component } from 'react';
import Item from './Item';
import EmptyList from './EmptyList';

const quickAdd = ['Eggs', 'Bread', 'Coffee'];

class ItemList extends Component {
  constructor(props) {
    super(props);
    this.state = { items: [], loading: true };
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
    // A new array: the clicked item is copied with bought flipped, the others stay as they are
    const updated = this.state.items.map((item) =>
      item.id === id ? { ...item, bought: !item.bought } : item
    );
    this.setState({ items: updated });
  };

  render() {
    // Tool 1: if before return. The whole output is different.
    if (this.state.loading) {
      return <p>Loading items...</p>;
    }

    const items = this.state.items;
    const boughtCount = items.filter((item) => item.bought).length;
    const allBought = items.length > 0 && boughtCount === items.length;

    return (
      <section>
        {/* Tool 2: ? : shows this component OR that one */}
        {items.length === 0 ? (
          <EmptyList />
        ) : (
          <ul>
            {items.map((item) => (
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

        {/* Tool 3: && shows this OR nothing. Try it: delete "> 0" and watch a 0 appear. */}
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
