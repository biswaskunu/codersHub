import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Reads/writes a single URL query parameter so UI state (search text, filters,
 * open roadmap) is shareable and survives a refresh.
 */
export function useQueryParam(key: string, fallback = ''): [string, (next: string) => void] {
  const [params, setParams] = useSearchParams();
  const value = params.get(key) ?? fallback;

  const set = useCallback(
    (next: string) => {
      setParams(
        (prev) => {
          const copy = new URLSearchParams(prev);
          if (!next || next === fallback) copy.delete(key);
          else copy.set(key, next);
          return copy;
        },
        { replace: true },
      );
    },
    [key, fallback, setParams],
  );

  return [value, set];
}
