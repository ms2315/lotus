import { lazy, Suspense } from 'react';
import { Landing } from './components/Landing/Landing.jsx';
import { PLACE, usePlace } from './hooks/usePlace.js';

const loaders = {
  [PLACE.POND]: () => import('./components/Pond/Pond.jsx'),
  [PLACE.MUSEUM]: () => import('./components/Museum/Museum.jsx'),
  [PLACE.DIARY]: () => import('./components/Diary/Diary.jsx'),
};
const Pond = lazy(loaders[PLACE.POND]);
const Museum = lazy(loaders[PLACE.MUSEUM]);
const Diary = lazy(loaders[PLACE.DIARY]);

export function App() {
  const { place, visited, goTo, goBack } = usePlace();

  return (
    <Suspense fallback={null}>
      {/* The pond stays, so that an opened lotus is still open on the next visit */}
      {visited.has(PLACE.POND) && <Pond away={place !== PLACE.POND} onLeave={goBack} />}
      {place === PLACE.MUSEUM && <Museum onLeave={goBack} />}
      {place === PLACE.DIARY && <Diary onLeave={goBack} />}
      {place === PLACE.PATHS && (
        <Landing returning={visited.size > 0} onSetOut={(next) => loaders[next]()} onArrive={goTo} />
      )}
    </Suspense>
  );
}
