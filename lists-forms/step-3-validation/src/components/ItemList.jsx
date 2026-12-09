// Session 26 · Step 3 (slide 11): the list gives the form what it needs, and gets new items back
import { Component } from 'react';
import Item from './Item';
import EmptyList from './EmptyList';
import AddItemForm from './AddItemForm';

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

  // The form calls this with a checked name and quantity
  addItem = (name, quantity) => {
    const newItem = { id: Date.now(), name: name, quantity: quantity, bought: false };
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

    // Filter first, then map (step 1)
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

        {/* Data down (items, for the duplicate check), events up (onAdd) */}
        <AddItemForm items={items} onAdd={this.addItem} />
      </section>
    );
  }
}

export default ItemList;
