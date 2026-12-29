import { useCallback, useState } from 'react';

export const PLACE = { POND: 'pond', MUSEUM: 'museum', DIARY: 'diary' };

/** Where the visitor is once the pond has opened. */
export function usePlace() {
  const [place, setPlace] = useState(PLACE.POND);
  return { place, goTo: setPlace, goHome: useCallback(() => setPlace(PLACE.POND), []) };
}
