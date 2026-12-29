import { useCallback, useState } from 'react';

export const PLACE = { PATHS: 'paths', POND: 'pond', MUSEUM: 'museum', DIARY: 'diary' };

/** Where the visitor is. `visited` remembers every place opened so far. */
export function usePlace() {
  const [place, setPlace] = useState(PLACE.PATHS);
  const [visited, setVisited] = useState(() => new Set());

  const goTo = useCallback((next) => {
    setPlace(next);
    setVisited((before) => new Set(before).add(next));
  }, []);
  const goBack = useCallback(() => setPlace(PLACE.PATHS), []);

  return { place, visited, goTo, goBack };
}
