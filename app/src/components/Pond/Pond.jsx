import { useExperience, PHASE } from '../../hooks/useExperience.js';
import { Button } from '../Button/Button.jsx';
import { FontPreloader } from '../FontPreloader/FontPreloader.jsx';
import { Gate } from '../Gate/Gate.jsx';
import { LotusStage } from '../LotusStage/LotusStage.jsx';
import { WelcomeDialog } from '../WelcomeDialog/WelcomeDialog.jsx';
import styles from './Pond.module.css';

/** The lotus under the moon, behind its messages and password. Kept while the visitor is `away`. */
export default function Pond({ away, onLeave }) {
  const { phase, step, nextStep, unlock, play } = useExperience();

  return (
    <div className={styles.pond} inert={away}>
      <LotusStage phase={phase} step={step} away={away} />
      <Gate step={step} leaving={phase !== PHASE.GATE} onNext={nextStep} onUnlock={unlock} />
      <WelcomeDialog open={phase === PHASE.WELCOME} onStart={play} />
      {(phase === PHASE.GATE || phase === PHASE.PLAYING) && (
        <Button className={styles.leave} onClick={onLeave}>
          Back to the paths
        </Button>
      )}
      <FontPreloader />
    </div>
  );
}
