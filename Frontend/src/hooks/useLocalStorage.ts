import { useCallback, useState } from 'react';

/** State persisted to localStorage with JSON serialization. Falls back to the
 * initial value when storage is unavailable or the key is unset. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = next instanceof Function ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* ignore quota / privacy errors */
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, set] as const;
}
