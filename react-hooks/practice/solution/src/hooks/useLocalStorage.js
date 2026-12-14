// Session 27 · Practice solution: task 4, a custom hook whose value survives a reload
// localStorage is a small store in the browser, one per website. It keeps text, even after a reload.
import { useState, useEffect } from 'react';

function useLocalStorage(key, startValue) {
  // Is something saved under this key already? getItem gives back the text, or null.
  const saved = localStorage.getItem(key);
  const [value, setValue] = useState(saved === null ? startValue : JSON.parse(saved));

  // Save it again every time the value changes. localStorage keeps only text, so stringify first.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  // The same pair useState gives back, so it can take useState's place
  return [value, setValue];
}

export default useLocalStorage;
