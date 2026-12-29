import { useSyncExternalStore } from 'react';

// The same condition as in Diary.module.css
const query = window.matchMedia('(max-aspect-ratio: 1/1)');

function subscribe(onChange) {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Whether only the right page of the book is visible. */
export const useNarrowScreen = () => useSyncExternalStore(subscribe, () => query.matches);
