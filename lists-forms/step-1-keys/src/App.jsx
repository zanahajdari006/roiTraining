// Session 26 · App.jsx, step 1: the keys demo takes the like button's place
import Header from './components/Header';
import KeyDemo from './components/KeyDemo';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header title="Shopping List" />
      <KeyDemo />
      <ItemList />
    </div>
  );
}

export default App;
