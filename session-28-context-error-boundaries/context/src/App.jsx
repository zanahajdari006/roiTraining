// Session 28 · Step 4: provide the shared list to the whole app.
import { ShoppingProvider } from './context/ShoppingContext';
import Header from './components/Header';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  return (
    <ShoppingProvider>
      <div className="app">
        <Header title="Shopping List" />
        <ItemList />
      </div>
    </ShoppingProvider>
  );
}

export default App;
