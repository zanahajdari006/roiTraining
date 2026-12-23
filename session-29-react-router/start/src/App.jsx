// Session 29 · Start: the Shopping List exactly where Session 28 left it. One screen, one URL.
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
