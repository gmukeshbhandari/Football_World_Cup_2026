import { useState, useEffect } from "react";

/**
 * useLocalStorage
 * Works like useState but persists the value to localStorage.
 * Value survives page refresh, tab close, and browser restart.
 * Only cleared when the user manually deletes browser data or
 * your code calls setValue(initialValue).
 *
 * NOTE: value must be JSON-serializable (string, number, array, plain object).
 *       For Sets, store as array — see App.jsx for the bookmarks pattern.
 *
 * @param {string} key          - localStorage key
 * @param {*}      initialValue - used only if no stored value exists yet
 */
export function useLocalStorage(key, initialValue) {
  // Read from localStorage once, synchronously, as the initial state.
  // If nothing is stored yet, fall back to initialValue.
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Sync to localStorage whenever value changes.
  // Writing to an external system (localStorage) is the intended use of useEffect.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full — ignore */
    }
  }, [key, value]);

  return [value, setValue];
}
