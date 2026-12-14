// Session 26 · App.jsx, steps 2 and 3: the keys demo has done its job
import Header from './components/Header';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header title="Shopping List" />
      <ItemList />
    </div>
  );
}

export default App;
