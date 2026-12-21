// Session 28 · Step 5: the context still works; now isolate a risky child with a boundary.
import { ShoppingProvider } from './context/ShoppingContext';
import Header from './components/Header';
import ItemList from './components/ItemList';
import ErrorDemo from './components/ErrorDemo';
import './App.css';

function App() {
  return (
    <ShoppingProvider>
      <div className="app">
        <Header title="Shopping List" />
        <ItemList />
        <ErrorDemo />
      </div>
    </ShoppingProvider>
  );
}

export default App;
