// Session 27 · Step 3 (slide 11): a second component that uses the same custom hook
import useFetch from '../hooks/useFetch';

function Suggestions(props) {
  // This component only needs the data, so only the first value gets a name
  const [ideas] = useFetch('/ideas.json', []);

  // Leave out the ideas that are already on the list
  const fresh = ideas.filter(
    (idea) => !props.items.find((item) => item.name.toLowerCase() === idea.toLowerCase())
  );

  // Nothing to suggest (still loading, or it's all on the list): draw nothing
  if (fresh.length === 0) {
    return null;
  }

  return (
    <div className="suggestions">
      <h2>Often bought</h2>
      {fresh.map((idea) => (
        <button key={idea} onClick={() => props.onAdd(idea, 1)}>
          + {idea}
        </button>
      ))}
    </div>
  );
}

export default Suggestions;
