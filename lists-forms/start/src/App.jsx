// Session 25 · App.jsx (the same in all three steps)
import Header from './components/Header';
import LikeButton from './components/LikeButton';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Step 3 try it: delete title="Shopping List" and the Header falls back to My List */}
      <Header title="Shopping List" />
      <LikeButton />
      <ItemList />
    </div>
  );
}

export default App;
