import { lazy, Suspense } from 'react';
import { FontPreloader } from './components/FontPreloader/FontPreloader.jsx';
import { Gate } from './components/Gate/Gate.jsx';
import { LotusStage } from './components/LotusStage/LotusStage.jsx';
import { PlaceMenu } from './components/PlaceMenu/PlaceMenu.jsx';
import { WelcomeDialog } from './components/WelcomeDialog/WelcomeDialog.jsx';
import { PHASE, useExperience } from './hooks/useExperience.js';
import { PLACE, usePlace } from './hooks/usePlace.js';

const Museum = lazy(() => import('./components/Museum/Museum.jsx'));
const Diary = lazy(() => import('./components/Diary/Diary.jsx'));

export function App() {
  const { phase, step, nextStep, unlock, play } = useExperience();
  const { place, goTo, goHome } = usePlace();
  const atPond = place === PLACE.POND;

  return (
    <>
      <LotusStage phase={phase} step={step} away={!atPond} />
      <Gate step={step} leaving={phase !== PHASE.GATE} onNext={nextStep} onUnlock={unlock} />
      <WelcomeDialog open={phase === PHASE.WELCOME} onStart={play} />
      <PlaceMenu visible={phase === PHASE.PLAYING && atPond} onGo={goTo} />
      <Suspense fallback={null}>
        {place === PLACE.MUSEUM && <Museum onLeave={goHome} />}
        {place === PLACE.DIARY && <Diary onLeave={goHome} />}
      </Suspense>
      <FontPreloader />
    </>
  );
}
