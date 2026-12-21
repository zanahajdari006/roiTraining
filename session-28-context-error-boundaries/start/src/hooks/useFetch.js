// Session 27 · Step 3 (slide 11): a custom hook
// A custom hook is a function whose name starts with use, and that calls other hooks.
// It shares logic, not state: every component that calls it gets its own data, loading and error.
import { useState, useEffect } from 'react';

function useFetch(url, startValue) {
  const [data, setData] = useState(startValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Could not load ' + url + ' (status ' + response.status + ')');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }
    load();
  }, [url]); // fetch again only if the url changes

  // An array, like useState, so each component chooses its own names
  return [data, setData, loading, error];
}

export default useFetch;
