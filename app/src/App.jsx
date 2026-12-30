import { lazy, Suspense, useState } from 'react';
import { Landing } from './components/Landing/Landing.jsx';
import { MagicTrail } from './components/MagicTrail/MagicTrail.jsx';
import { Riddle } from './components/Riddle/Riddle.jsx';
import { RIDDLES } from './content/riddles.js';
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
  const [solved, setSolved] = useState([]); // places whose riddle is answered, until the page is reloaded
  const riddle = solved.includes(place) ? null : RIDDLES[place];

  return (
    <>
    <Suspense fallback={null}>
      {/* The pond stays, so that an opened lotus is still open on the next visit */}
      {visited.has(PLACE.POND) && <Pond away={place !== PLACE.POND} onLeave={goBack} />}
      {riddle && <Riddle key={place} riddle={riddle} onSolve={() => setSolved([...solved, place])} onLeave={goBack} />}
      {place === PLACE.MUSEUM && !riddle && <Museum onLeave={goBack} />}
      {place === PLACE.DIARY && !riddle && <Diary onLeave={goBack} />}
      {place === PLACE.PATHS && (
        <Landing returning={visited.size > 0} onSetOut={(next) => loaders[next]()} onArrive={goTo} />
      )}
    </Suspense>
    <MagicTrail />
    </>
  );
}
