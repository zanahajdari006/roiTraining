// Session 27 · Practice solution: bonus 2, task 3's useEffect moved into a custom hook
// Without the bonus, this same useEffect sits in MovieList, with [movies] at the end.
import { useEffect } from 'react';

function useDocumentTitle(text) {
  // Runs after the first render, then again every time the text changes
  useEffect(() => {
    document.title = text; // the text on the browser tab
  }, [text]);
}

export default useDocumentTitle;
