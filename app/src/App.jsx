import { FontPreloader } from './components/FontPreloader/FontPreloader.jsx';
import { Gate } from './components/Gate/Gate.jsx';
import { LotusStage } from './components/LotusStage/LotusStage.jsx';
import { WelcomeDialog } from './components/WelcomeDialog/WelcomeDialog.jsx';
import { PHASE, useExperience } from './hooks/useExperience.js';

export function App() {
  const { phase, step, nextStep, unlock, play } = useExperience();

  return (
    <>
      <LotusStage phase={phase} step={step} />
      <Gate step={step} leaving={phase !== PHASE.GATE} onNext={nextStep} onUnlock={unlock} />
      <WelcomeDialog open={phase === PHASE.WELCOME} onStart={play} />
      <FontPreloader />
    </>
  );
}
