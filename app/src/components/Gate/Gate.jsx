import { useEffect, useState } from 'react';
import { GATE_MESSAGES } from '../../content/messages.js';
import { useFadeSwap } from '../../hooks/useFadeSwap.js';
import styles from './Gate.module.css';
import { MessageStep } from './MessageStep.jsx';
import { PasswordStep } from './PasswordStep.jsx';

const LEAVE_MS = 1900;

/** The questions before the flower. Fades away and unmounts its content once unlocked. */
export function Gate({ step, leaving, onNext, onUnlock }) {
  const { shown, swapping } = useFadeSwap(step);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(() => setGone(true), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [leaving]);

  if (gone) return null;

  return (
    <div className={`${styles.gate} ${leaving ? styles.leaving : ''}`} inert={leaving}>
      <div className={`${styles.content} ${swapping ? styles.swapping : ''}`} aria-live="polite">
        {shown < GATE_MESSAGES.length ? (
          <MessageStep
            message={GATE_MESSAGES[shown]}
            takeFocus={shown > 0}
            onNext={() => !swapping && onNext()}
          />
        ) : (
          <PasswordStep onUnlock={onUnlock} />
        )}
      </div>
    </div>
  );
}
